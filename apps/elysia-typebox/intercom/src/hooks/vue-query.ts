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

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getMacrosIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.macros>[0]>) {
  return ['macros', '/macros/{id}', toValue(params)] as const
}

export function getMacrosIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.macros>[0]>,
  options?: Parameters<ReturnType<typeof client.macros>['get']>[0],
) {
  return {
    queryKey: computed(() => getMacrosIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .macros(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMacrosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.macros>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.macros>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMacrosIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.macros>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMacrosIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .macros(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMacrosQueryKey(options?: Parameters<typeof client.macros.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macros', '/macros', keyArgs] as const
}

export function getMacrosQueryOptions(options?: Parameters<typeof client.macros.get>[0]) {
  return {
    queryKey: getMacrosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.macros.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMacros<
  TData = Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.macros.get>>, { error: null }>['data'],
          ReturnType<typeof getMacrosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.macros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMacrosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.macros.get({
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

export function getPutAdminsAdminIdAwayMutationKey() {
  return ['admins', '/admins/{admin_id}/away', 'PUT'] as const
}

export function getPutAdminsAdminIdAwayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['away']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admins>[0]>) {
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
      const { data, error } = await client.admins(toValue(params)).away.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.admins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdminsActivityLogsQueryOptions(
  options?: Parameters<typeof client.admins.activity_logs.get>[0],
) {
  return {
    queryKey: getAdminsActivityLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admins.activity_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admins.activity_logs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminsActivityLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminsActivityLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admins.activity_logs.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdminsActivityLogEventTypesQueryOptions(
  options?: Parameters<typeof client.admins.activity_log_event_types.get>[0],
) {
  return {
    queryKey: getAdminsActivityLogEventTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admins.activity_log_event_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.admins.activity_log_event_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminsActivityLogEventTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAdminsActivityLogEventTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admins.activity_log_event_types.get({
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

export function getAdminsQueryKey(options?: Parameters<typeof client.admins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admins', '/admins', keyArgs] as const
}

export function getAdminsQueryOptions(options?: Parameters<typeof client.admins.get>[0]) {
  return {
    queryKey: getAdminsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admins.get({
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

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
) {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .office_hours_schedules(toValue(params))
        .office_hours_exceptions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .office_hours_schedules(toValue(params))
          .office_hours_exceptions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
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
        .office_hours_schedules(toValue(params))
        .office_hours_exceptions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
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
        .office_hours_schedules(toValue(params))
        .office_hours_exceptions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
) {
  return [
    'office_hours_schedules',
    '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
    toValue(params),
  ] as const
}

export function getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: Parameters<
    ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .office_hours_schedules(toValue(params))
        .office_hours_exceptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.office_hours_schedules>['office_hours_exceptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .office_hours_schedules(toValue(params))
          .office_hours_exceptions.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>) {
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
        .office_hours_schedules(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
) {
  return ['office_hours_schedules', '/office_hours_schedules/{id}', toValue(params)] as const
}

export function getOfficeHoursSchedulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: Parameters<ReturnType<typeof client.office_hours_schedules>['get']>[0],
) {
  return {
    queryKey: computed(() => getOfficeHoursSchedulesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .office_hours_schedules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.office_hours_schedules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficeHoursSchedulesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfficeHoursSchedulesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .office_hours_schedules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>) {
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
      const { data, error } = await client
        .office_hours_schedules(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>) {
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
      const { data, error } = await client
        .office_hours_schedules(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.office_hours_schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOfficeHoursSchedulesQueryOptions(
  options?: Parameters<typeof client.office_hours_schedules.get>[0],
) {
  return {
    queryKey: getOfficeHoursSchedulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.office_hours_schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.office_hours_schedules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficeHoursSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.office_hours_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOfficeHoursSchedulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.office_hours_schedules.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdminsAdminIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admins>[0]>,
) {
  return ['admins', '/admins/{admin_id}', toValue(params)] as const
}

export function getAdminsAdminIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admins>[0]>,
  options?: Parameters<ReturnType<typeof client.admins>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminsAdminIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .admins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminsAdminId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminsAdminIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminsAdminIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .admins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admins.remove.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.admins.remove.delete>[0]
            options: Parameters<typeof client.admins.remove.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getAiContentImportSourcesQueryOptions(
  options?: Parameters<typeof client.ai.content_import_sources.get>[0],
) {
  return {
    queryKey: getAiContentImportSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ai.content_import_sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ai.content_import_sources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAiContentImportSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.content_import_sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAiContentImportSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ai.content_import_sources.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>,
) {
  return ['ai', '/ai/content_import_sources/{source_id}', toValue(params)] as const
}

export function getAiContentImportSourcesSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>,
  options?: Parameters<ReturnType<typeof client.ai.content_import_sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getAiContentImportSourcesSourceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ai
        .content_import_sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.content_import_sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAiContentImportSourcesSourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAiContentImportSourcesSourceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ai
          .content_import_sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>) {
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
      const { data, error } = await client.ai
        .content_import_sources(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>) {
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
      const { data, error } = await client.ai
        .content_import_sources(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.content_import_sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAiExternalPagesQueryOptions(
  options?: Parameters<typeof client.ai.external_pages.get>[0],
) {
  return {
    queryKey: getAiExternalPagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ai.external_pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ai.external_pages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ai.external_pages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAiExternalPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ai.external_pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAiExternalPagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ai.external_pages.get({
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
) {
  return ['ai', '/ai/external_pages/{page_id}', toValue(params)] as const
}

export function getAiExternalPagesPageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  options?: Parameters<ReturnType<typeof client.ai.external_pages>['get']>[0],
) {
  return {
    queryKey: computed(() => getAiExternalPagesPageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ai
        .external_pages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ai.external_pages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAiExternalPagesPageIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAiExternalPagesPageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ai
          .external_pages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>) {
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
      const { data, error } = await client.ai.external_pages(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>) {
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
      const { data, error } = await client.ai.external_pages(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>) {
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
      const { data, error } = await client.ai
        .external_pages(toValue(params))
        .tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ai.external_pages>['tags']>[0]>,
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
        .external_pages(toValue(params))
        .tags(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ai.external_pages>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ai.external_pages>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getArticlesQueryOptions(options?: Parameters<typeof client.articles.get>[0]) {
  return {
    queryKey: getArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArticles<
  TData = Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
          ReturnType<typeof getArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.articles.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.articles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.articles.post>[0]
            options?: Parameters<typeof client.articles.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getArticlesArticleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
) {
  return ['articles', '/articles/{article_id}', toValue(params)] as const
}

export function getArticlesArticleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useArticlesArticleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutArticlesArticleIdMutationKey() {
  return ['articles', '/articles/{article_id}', 'PUT'] as const
}

export function getPutArticlesArticleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>) {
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
      const { data, error } = await client.articles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutArticlesArticleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>) {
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
      const { data, error } = await client.articles(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getArticlesIdDraftQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
) {
  return ['articles', '/articles/{id}/draft', toValue(params)] as const
}

export function getArticlesIdDraftQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['draft']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesIdDraftQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['draft']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesIdDraftQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.articles>['draft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getArticlesIdDraftQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .draft.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>) {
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
      const { data, error } = await client.articles(toValue(params)).draft.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>) {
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
      const { data, error } = await client
        .articles(toValue(params))
        .draft.publish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>) {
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
      const { data, error } = await client.articles(toValue(params)).tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['tags']>[0]>,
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
      const { data, error } = await client
        .articles(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles/{article_id}/versions', toValue(params), keyArgs] as const
}

export function getArticlesArticleIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getArticlesArticleIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getArticlesArticleIdVersionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'articles',
    '/articles/{article_id}/versions/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getArticlesArticleIdVersionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getArticlesArticleIdVersionsIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .articles(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.articles>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getArticlesArticleIdVersionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getArticlesArticleIdVersionsIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .articles(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getArticlesSearchQueryOptions(
  options?: Parameters<typeof client.articles.search.get>[0],
) {
  return {
    queryKey: getArticlesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.articles.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useArticlesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.articles.search.get>>, { error: null }>['data'],
          ReturnType<typeof getArticlesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.articles.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getArticlesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.articles.search.get({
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

export function getAwayStatusReasonsQueryKey() {
  return ['away_status_reasons', '/away_status_reasons'] as const
}

export function getAwayStatusReasonsQueryOptions(
  options?: Parameters<typeof client.away_status_reasons.get>[0],
) {
  return {
    queryKey: getAwayStatusReasonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.away_status_reasons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.away_status_reasons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.away_status_reasons.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAwayStatusReasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.away_status_reasons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAwayStatusReasonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.away_status_reasons.get({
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

export function getAudiencesQueryKey(options?: Parameters<typeof client.audiences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audiences', '/audiences', keyArgs] as const
}

export function getAudiencesQueryOptions(options?: Parameters<typeof client.audiences.get>[0]) {
  return {
    queryKey: getAudiencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.audiences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAudiences<
  TData = Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audiences.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.audiences.get>>, { error: null }>['data'],
          ReturnType<typeof getAudiencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audiences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAudiencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.audiences.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.audiences.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.audiences.post>[0]
            options?: Parameters<typeof client.audiences.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getAudiencesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
) {
  return ['audiences', '/audiences/{id}', toValue(params)] as const
}

export function getAudiencesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: Parameters<ReturnType<typeof client.audiences>['get']>[0],
) {
  return {
    queryKey: computed(() => getAudiencesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .audiences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAudiencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.audiences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAudiencesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audiences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAudiencesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .audiences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAudiencesIdMutationKey() {
  return ['audiences', '/audiences/{id}', 'PUT'] as const
}

export function getPutAudiencesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>) {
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
      const { data, error } = await client.audiences(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAudiencesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.audiences>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>) {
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
      const { data, error } = await client.audiences(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.audiences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.reporting_data>[0]>,
) {
  return ['export', '/export/reporting_data/{job_identifier}', toValue(params)] as const
}

export function getExportReportingDataJobIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.reporting_data>[0]>,
  options?: Parameters<ReturnType<typeof client.export.reporting_data>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportReportingDataJobIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export
        .reporting_data(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.reporting_data>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.reporting_data>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportReportingDataJobIdentifierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportReportingDataJobIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export
          .reporting_data(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportReportingDataGetDatasetsQueryKey() {
  return ['export', '/export/reporting_data/get_datasets'] as const
}

export function getExportReportingDataGetDatasetsQueryOptions(
  options?: Parameters<typeof client.export.reporting_data.get_datasets.get>[0],
) {
  return {
    queryKey: getExportReportingDataGetDatasetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.reporting_data.get_datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.export.reporting_data.get_datasets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportReportingDataGetDatasetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getExportReportingDataGetDatasetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.reporting_data.get_datasets.get({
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

export function getDownloadReportingDataJobIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.download.reporting_data>[0]>,
) {
  return ['download', '/download/reporting_data/{job_identifier}', toValue(params)] as const
}

export function getDownloadReportingDataJobIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.download.reporting_data>[0]>,
  options: Parameters<ReturnType<typeof client.download.reporting_data>['get']>[0],
) {
  return {
    queryKey: computed(() => getDownloadReportingDataJobIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.download
        .reporting_data(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.download.reporting_data>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download.reporting_data>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDownloadReportingDataJobIdentifierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDownloadReportingDataJobIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.download
          .reporting_data(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.start.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.start.post>[0]
            options?: Parameters<typeof client.fin.start.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.reply.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.reply.post>[0]
            options?: Parameters<typeof client.fin.reply.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.csat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.csat.post>[0]
            options?: Parameters<typeof client.fin.csat.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.ask.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.ask.post>[0]
            options?: Parameters<typeof client.fin.ask.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.fin.procedures>[0]>) {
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
      const { data, error } = await client.fin.procedures(toValue(params)).run.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.fin.procedures>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fin.escalate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fin.escalate.post>[0]
            options?: Parameters<typeof client.fin.escalate.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'help_center',
    '/help_center/help_centers/{help_center_id}/redirects',
    toValue(params),
    keyArgs,
  ] as const
}

export function getHelpCenterHelpCentersHelpCenterIdRedirectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  options?: Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help_center
        .help_centers(toValue(params))
        .redirects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHelpCenterHelpCentersHelpCenterIdRedirectsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help_center
          .help_centers(toValue(params))
          .redirects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>) {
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
        .help_centers(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0]
  >,
) {
  return [
    'help_center',
    '/help_center/help_centers/{help_center_id}/redirects/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help_center
        .help_centers(toValue(params))
        .redirects(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.help_center.help_centers>['redirects']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHelpCenterHelpCentersHelpCenterIdRedirectsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help_center
          .help_centers(toValue(params))
          .redirects(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0]
  >,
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
        .help_centers(toValue(params))
        .redirects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.help_center.help_centers>['redirects']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getHelpCenterCollectionsQueryOptions(
  options?: Parameters<typeof client.help_center.collections.get>[0],
) {
  return {
    queryKey: getHelpCenterCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help_center.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.help_center.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.help_center.collections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHelpCenterCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHelpCenterCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help_center.collections.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>,
) {
  return ['help_center', '/help_center/collections/{collection_id}', toValue(params)] as const
}

export function getHelpCenterCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.help_center.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getHelpCenterCollectionsCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help_center
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.help_center.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHelpCenterCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHelpCenterCollectionsCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help_center
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>) {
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
      const { data, error } = await client.help_center
        .collections(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>) {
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
      const { data, error } = await client.help_center
        .collections(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
) {
  return ['help_center', '/help_center/help_centers/{help_center_id}', toValue(params)] as const
}

export function getHelpCenterHelpCentersHelpCenterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  options?: Parameters<ReturnType<typeof client.help_center.help_centers>['get']>[0],
) {
  return {
    queryKey: computed(() => getHelpCenterHelpCentersHelpCenterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help_center
        .help_centers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.help_center.help_centers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.help_center.help_centers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHelpCenterHelpCentersHelpCenterIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHelpCenterHelpCentersHelpCenterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help_center
          .help_centers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHelpCenterHelpCentersQueryKey() {
  return ['help_center', '/help_center/help_centers'] as const
}

export function getHelpCenterHelpCentersQueryOptions(
  options?: Parameters<typeof client.help_center.help_centers.get>[0],
) {
  return {
    queryKey: getHelpCenterHelpCentersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.help_center.help_centers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.help_center.help_centers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHelpCenterHelpCentersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.help_center.help_centers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHelpCenterHelpCentersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.help_center.help_centers.get({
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

export function getInternalArticlesQueryKey(
  options?: Parameters<typeof client.internal_articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal_articles', '/internal_articles', keyArgs] as const
}

export function getInternalArticlesQueryOptions(
  options?: Parameters<typeof client.internal_articles.get>[0],
) {
  return {
    queryKey: getInternalArticlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal_articles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalArticlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal_articles.get({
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
) {
  return ['internal_articles', '/internal_articles/{internal_article_id}', toValue(params)] as const
}

export function getInternalArticlesInternalArticleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  options?: Parameters<ReturnType<typeof client.internal_articles>['get']>[0],
) {
  return {
    queryKey: computed(() => getInternalArticlesInternalArticleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .internal_articles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.internal_articles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalArticlesInternalArticleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInternalArticlesInternalArticleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .internal_articles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>) {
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
      const { data, error } = await client.internal_articles(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>) {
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
      const { data, error } = await client.internal_articles(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>) {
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
      const { data, error } = await client
        .internal_articles(toValue(params))
        .tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.internal_articles>['tags']>[0]>,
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
        .internal_articles(toValue(params))
        .tags(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.internal_articles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.internal_articles>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInternalArticlesSearchQueryOptions(
  options?: Parameters<typeof client.internal_articles.search.get>[0],
) {
  return {
    queryKey: getInternalArticlesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal_articles.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.internal_articles.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalArticlesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal_articles.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalArticlesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal_articles.search.get({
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

export function getFoldersQueryKey(options?: Parameters<typeof client.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders', keyArgs] as const
}

export function getFoldersQueryOptions(options?: Parameters<typeof client.folders.get>[0]) {
  return {
    queryKey: getFoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
          ReturnType<typeof getFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.folders.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getFoldersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>,
) {
  return ['folders', '/folders/{id}', toValue(params)] as const
}

export function getFoldersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  return {
    queryKey: computed(() => getFoldersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoldersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFoldersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFoldersIdMutationKey() {
  return ['folders', '/folders/{id}', 'PUT'] as const
}

export function getPutFoldersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>) {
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
      const { data, error } = await client.folders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>) {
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
      const { data, error } = await client.folders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpAllowlistQueryOptions(
  options?: Parameters<typeof client.ip_allowlist.get>[0],
) {
  return {
    queryKey: getIpAllowlistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ip_allowlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpAllowlist<
  TData = Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_allowlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ip_allowlist.get>>, { error: null }>['data'],
          ReturnType<typeof getIpAllowlistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_allowlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpAllowlistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ip_allowlist.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ip_allowlist.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ip_allowlist.put>[0]
            options?: Parameters<typeof client.ip_allowlist.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getCompaniesQueryOptions(options?: Parameters<typeof client.companies.get>[0]) {
  return {
    queryKey: getCompaniesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          ReturnType<typeof getCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompaniesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.companies.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.companies.post>[0]
            options?: Parameters<typeof client.companies.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{company_id}', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCompaniesCompanyIdMutationKey() {
  return ['companies', '/companies/{company_id}', 'PUT'] as const
}

export function getPutCompaniesCompanyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client.companies(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCompaniesCompanyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client.companies(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{company_id}/contacts', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdContactsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdContactsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdSegmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{company_id}/segments', toValue(params)] as const
}

export function getCompaniesCompanyIdSegmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['segments']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdSegmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['segments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdSegmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdSegmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .segments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{company_id}/notes', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdNotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdNotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .notes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client.companies(toValue(params)).notes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.companies.list.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.companies.list.post>[0]
            options?: Parameters<typeof client.companies.list.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getCompaniesScrollQueryOptions(
  options?: Parameters<typeof client.companies.scroll.get>[0],
) {
  return {
    queryKey: getCompaniesScrollQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.companies.scroll.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesScroll<
  TData = Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.scroll.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.companies.scroll.get>>, { error: null }>['data'],
          ReturnType<typeof getCompaniesScrollQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.scroll.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompaniesScrollQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.companies.scroll.get({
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

export function getContactsContactIdCompaniesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/companies', toValue(params), keyArgs] as const
}

export function getContactsContactIdCompaniesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['companies']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdCompaniesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .companies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['companies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdCompaniesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdCompaniesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .companies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).companies.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['companies']>[0]>,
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
      const { data, error } = await client
        .contacts(toValue(params))
        .companies(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['companies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}/notes', toValue(params), keyArgs] as const
}

export function getContactsContactIdNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdNotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['notes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdNotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdNotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .notes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).notes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{contact_id}/segments', toValue(params)] as const
}

export function getContactsContactIdSegmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['segments']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdSegmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['segments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdSegmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdSegmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .segments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsContactIdSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{contact_id}/subscriptions', toValue(params)] as const
}

export function getContactsContactIdSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdSubscriptionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdSubscriptionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client
        .contacts(toValue(params))
        .subscriptions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['subscriptions']>[0]>,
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
        .contacts(toValue(params))
        .subscriptions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['subscriptions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getContactsContactIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{contact_id}/tags', toValue(params)] as const
}

export function getContactsContactIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdTagsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdTagsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['tags']>[0]>,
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
      const { data, error } = await client
        .contacts(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getContactsDeletedQueryOptions(
  options?: Parameters<typeof client.contacts.deleted.get>[0],
) {
  return {
    queryKey: getContactsDeletedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.deleted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsDeleted<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.deleted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.deleted.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsDeletedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsDeletedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.deleted.get({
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

export function getContactsContactIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{contact_id}', toValue(params), keyArgs] as const
}

export function getContactsContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsContactIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsContactIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutContactsContactIdMutationKey() {
  return ['contacts', '/contacts/{contact_id}', 'PUT'] as const
}

export function getPutContactsContactIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsContactId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.merge.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.merge.post>[0]
            options?: Parameters<typeof client.contacts.merge.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.search.post>[0]
            options?: Parameters<typeof client.contacts.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getContactsActivitiesQueryOptions(
  options?: Parameters<typeof client.contacts.activities.get>[0],
) {
  return {
    queryKey: getContactsActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.contacts.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.activities.get({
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

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions(options?: Parameters<typeof client.contacts.get>[0]) {
  return {
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.post>[0]
            options?: Parameters<typeof client.contacts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.find_by_external_id>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'contacts',
    '/contacts/find_by_external_id/{external_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContactsFindByExternalIdExternalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.find_by_external_id>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.find_by_external_id>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsFindByExternalIdExternalIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .find_by_external_id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.find_by_external_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.find_by_external_id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsFindByExternalIdExternalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContactsFindByExternalIdExternalIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .find_by_external_id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).archive.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).unarchive.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getContactsIdBannersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{id}/banners', toValue(params)] as const
}

export function getContactsIdBannersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['banners']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdBannersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .banners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['banners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdBannersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['banners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdBannersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .banners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['banners']>[0]>,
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
        .contacts(toValue(params))
        .banners(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>['banners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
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
      const { data, error } = await client.contacts(toValue(params)).block.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{id}/merge_histories', toValue(params), keyArgs] as const
}

export function getContactsIdMergeHistoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['merge_histories']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdMergeHistoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .merge_histories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['merge_histories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdMergeHistoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsIdMergeHistoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .merge_histories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.bulk.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.bulk.put>[0]
            options?: Parameters<typeof client.contacts.bulk.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.bulk.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.bulk.post>[0]
            options?: Parameters<typeof client.contacts.bulk.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getContactsBulkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.bulk>[0]>,
) {
  return ['contacts', '/contacts/bulk/{id}', toValue(params)] as const
}

export function getContactsBulkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.bulk>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.bulk>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsBulkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .bulk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.bulk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.bulk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsBulkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.bulk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsBulkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .bulk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getContentSearchQueryOptions(
  options?: Parameters<typeof client.content.search.get>[0],
) {
  return {
    queryKey: getContentSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.content.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContentSearch<
  TData = Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.content.search.get>>, { error: null }>['data'],
          ReturnType<typeof getContentSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContentSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.content.search.get({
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

export function getContentSnippetsQueryKey(
  options?: Parameters<typeof client.content_snippets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_snippets', '/content_snippets', keyArgs] as const
}

export function getContentSnippetsQueryOptions(
  options?: Parameters<typeof client.content_snippets.get>[0],
) {
  return {
    queryKey: getContentSnippetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.content_snippets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContentSnippets<
  TData = Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.content_snippets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.content_snippets.get>>, { error: null }>['data'],
          ReturnType<typeof getContentSnippetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_snippets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContentSnippetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.content_snippets.get({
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
) {
  return ['content_snippets', '/content_snippets/{id}', toValue(params)] as const
}

export function getContentSnippetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  options?: Parameters<ReturnType<typeof client.content_snippets>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentSnippetsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .content_snippets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content_snippets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentSnippetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content_snippets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContentSnippetsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .content_snippets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>) {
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
      const { data, error } = await client.content_snippets(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>) {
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
      const { data, error } = await client.content_snippets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>) {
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
      const { data, error } = await client
        .content_snippets(toValue(params))
        .tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.content_snippets>['tags']>[0]>,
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
        .content_snippets(toValue(params))
        .tags(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.content_snippets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.content_snippets>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDynamicContentsQueryOptions(
  options?: Parameters<typeof client.dynamic_contents.get>[0],
) {
  return {
    queryKey: getDynamicContentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dynamic_contents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDynamicContents<
  TData = Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamic_contents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dynamic_contents.get>>, { error: null }>['data'],
          ReturnType<typeof getDynamicContentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dynamic_contents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDynamicContentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dynamic_contents.get({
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>,
) {
  return ['dynamic_contents', '/dynamic_contents/{id}', toValue(params)] as const
}

export function getDynamicContentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>,
  options?: Parameters<ReturnType<typeof client.dynamic_contents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDynamicContentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dynamic_contents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dynamic_contents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDynamicContentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dynamic_contents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDynamicContentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dynamic_contents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>) {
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
      const { data, error } = await client.dynamic_contents(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>) {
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
      const { data, error } = await client.dynamic_contents(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dynamic_contents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['tags']>[0]>,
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
      const { data, error } = await client
        .conversations(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getConversationsQueryOptions(
  options?: Parameters<typeof client.conversations.get>[0],
) {
  return {
    queryKey: getConversationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversations<
  TData = Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conversations.get>>, { error: null }>['data'],
          ReturnType<typeof getConversationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conversations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.post>[0]
            options?: Parameters<typeof client.conversations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations', '/conversations/{conversation_id}', toValue(params), keyArgs] as const
}

export function getConversationsConversationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsConversationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsConversationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsConversationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).reply.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).parts.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client
        .conversations(toValue(params))
        .customers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['customers']>[0]>,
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
        .conversations(toValue(params))
        .customers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.conversations>['customers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{id}/handling_events', toValue(params)] as const
}

export function getConversationsIdHandlingEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['handling_events']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsIdHandlingEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .handling_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['handling_events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsIdHandlingEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsIdHandlingEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .handling_events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsIdHitlEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
) {
  return ['conversations', '/conversations/{id}/hitl_events', toValue(params)] as const
}

export function getConversationsIdHitlEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['hitl_events']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsIdHitlEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .hitl_events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations>['hitl_events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsIdHitlEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsIdHitlEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .hitl_events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversationsIdSideConversationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversations',
    '/conversations/{id}/side_conversations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversationsIdSideConversationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations>['side_conversations']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsIdSideConversationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversations(toValue(params))
        .side_conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversations>['side_conversations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsIdSideConversationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsIdSideConversationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversations(toValue(params))
          .side_conversations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).rating.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client.conversations(toValue(params)).merge.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>) {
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
      const { data, error } = await client
        .conversations(toValue(params))
        .convert.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getConversationsDeletedQueryOptions(
  options?: Parameters<typeof client.conversations.deleted.get>[0],
) {
  return {
    queryKey: getConversationsDeletedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.deleted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.deleted.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.deleted.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsDeletedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.deleted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsDeletedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.deleted.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getConversationsAttributesQueryOptions(
  options?: Parameters<typeof client.conversations.attributes.get>[0],
) {
  return {
    queryKey: getConversationsAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversations.attributes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversations.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversationsAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations.attributes.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
) {
  return ['conversations', '/conversations/attributes/{id}', toValue(params)] as const
}

export function getConversationsAttributesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.attributes>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsAttributesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations
        .attributes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.attributes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsAttributesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversationsAttributesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations
          .attributes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>) {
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
      const { data, error } = await client.conversations
        .attributes(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>) {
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
      const { data, error } = await client.conversations
        .attributes(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>) {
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
        .attributes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0]
  >,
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
        .attributes(toValue(params))
        .options(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0]
  >,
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
        .attributes(toValue(params))
        .options(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.attributes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.conversations.attributes>['options']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCustomObjectInstancesCustomObjectTypeIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_object_instances>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_object_instances(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_object_instances>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomObjectInstancesCustomObjectTypeIdentifierQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_object_instances(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>) {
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
      const { data, error } = await client
        .custom_object_instances(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>) {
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
      const { data, error } = await client
        .custom_object_instances(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.custom_object_instances>>[0]>,
) {
  return [
    'custom_object_instances',
    '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.custom_object_instances>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_object_instances(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.custom_object_instances>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.custom_object_instances>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_object_instances(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.custom_object_instances>>[0]>,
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
        .custom_object_instances(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.custom_object_instances>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.custom_object_instances>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDataAttributesQueryOptions(
  options?: Parameters<typeof client.data_attributes.get>[0],
) {
  return {
    queryKey: getDataAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data_attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataAttributes<
  TData = Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data_attributes.get>>, { error: null }>['data'],
          ReturnType<typeof getDataAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data_attributes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.data_attributes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.data_attributes.post>[0]
            options?: Parameters<typeof client.data_attributes.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.data_attributes>[0]>) {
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
      const { data, error } = await client.data_attributes(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDataConnectorsQueryOptions(
  options?: Parameters<typeof client.data_connectors.get>[0],
) {
  return {
    queryKey: getDataConnectorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data_connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataConnectors<
  TData = Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data_connectors.get>>, { error: null }>['data'],
          ReturnType<typeof getDataConnectorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataConnectorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data_connectors.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.data_connectors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.data_connectors.post>[0]
            options?: Parameters<typeof client.data_connectors.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data_connectors', '/data_connectors/{id}', toValue(params), keyArgs] as const
}

export function getDataConnectorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataConnectorsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .data_connectors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_connectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataConnectorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataConnectorsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .data_connectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>) {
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
      const { data, error } = await client.data_connectors(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>) {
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
      const { data, error } = await client.data_connectors(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'data_connectors',
    '/data_connectors/{data_connector_id}/execution_results',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDataConnectorsDataConnectorIdExecutionResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.data_connectors>['execution_results']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDataConnectorsDataConnectorIdExecutionResultsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .data_connectors(toValue(params))
        .execution_results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.data_connectors>['execution_results']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataConnectorsDataConnectorIdExecutionResultsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .data_connectors(toValue(params))
          .execution_results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0]
  >,
) {
  return [
    'data_connectors',
    '/data_connectors/{data_connector_id}/execution_results/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDataConnectorsDataConnectorIdExecutionResultsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .data_connectors(toValue(params))
        .execution_results(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.data_connectors>['execution_results']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.data_connectors>['execution_results']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDataConnectorsDataConnectorIdExecutionResultsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .data_connectors(toValue(params))
          .execution_results(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataConnectorsIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data_connectors', '/data_connectors/{id}/versions', toValue(params), keyArgs] as const
}

export function getDataConnectorsIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.data_connectors>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getDataConnectorsIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .data_connectors(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_connectors>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataConnectorsIdVersionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDataConnectorsIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .data_connectors(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataConnectorsIdVersionsVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_connectors>['versions']>[0]>,
) {
  return [
    'data_connectors',
    '/data_connectors/{id}/versions/{version_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDataConnectorsIdVersionsVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_connectors>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataConnectorsIdVersionsVersionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .data_connectors(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_connectors>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_connectors>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataConnectorsIdVersionsVersionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDataConnectorsIdVersionsVersionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .data_connectors(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_connectors>['versions']>[0]>,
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
        .data_connectors(toValue(params))
        .versions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.data_connectors>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_connectors>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEventsQueryOptions(options: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.content.data>[0]>,
) {
  return ['export', '/export/content/data/{job_identifier}', toValue(params)] as const
}

export function getExportContentDataJobIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.content.data>[0]>,
  options?: Parameters<ReturnType<typeof client.export.content.data>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportContentDataJobIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export.content
        .data(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.content.data>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.content.data>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportContentDataJobIdentifierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportContentDataJobIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export.content
          .data(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.export.cancel>[0]>) {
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
      const { data, error } = await client.export.cancel(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.cancel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.download.content.data>[0]>,
) {
  return ['download', '/download/content/data/{job_identifier}', toValue(params)] as const
}

export function getDownloadContentDataJobIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.download.content.data>[0]>,
  options?: Parameters<ReturnType<typeof client.download.content.data>['get']>[0],
) {
  return {
    queryKey: computed(() => getDownloadContentDataJobIdentifierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.download.content
        .data(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.download.content.data>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.download.content.data>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDownloadContentDataJobIdentifierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDownloadContentDataJobIdentifierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.download.content
          .data(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJobsStatusJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs.status>[0]>,
) {
  return ['jobs', '/jobs/status/{job_id}', toValue(params)] as const
}

export function getJobsStatusJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs.status>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs.status>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsStatusJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.jobs.status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs.status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsStatusJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsStatusJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getMessagesWhatsappStatusQueryOptions(
  options: Parameters<typeof client.messages.whatsapp.status.get>[0],
) {
  return {
    queryKey: getMessagesWhatsappStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messages.whatsapp.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messages.whatsapp.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesWhatsappStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.whatsapp.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagesWhatsappStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messages.whatsapp.status.get({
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

export function getMessagesStatusQueryKey(
  options: Parameters<typeof client.messages.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages/status', keyArgs] as const
}

export function getMessagesStatusQueryOptions(
  options: Parameters<typeof client.messages.status.get>[0],
) {
  return {
    queryKey: getMessagesStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messages.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.messages.status.get>>, { error: null }>['data'],
          ReturnType<typeof getMessagesStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagesStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messages.status.get({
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

export function getNewsNewsItemsQueryKey(
  options?: Parameters<typeof client.news.news_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['news', '/news/news_items', keyArgs] as const
}

export function getNewsNewsItemsQueryOptions(
  options?: Parameters<typeof client.news.news_items.get>[0],
) {
  return {
    queryKey: getNewsNewsItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.news.news_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewsNewsItems<
  TData = Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.news_items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.news.news_items.get>>, { error: null }>['data'],
          ReturnType<typeof getNewsNewsItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.news_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewsNewsItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.news.news_items.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.news.news_items.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.news.news_items.post>[0]
            options?: Parameters<typeof client.news.news_items.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>,
) {
  return ['news', '/news/news_items/{news_item_id}', toValue(params)] as const
}

export function getNewsNewsItemsNewsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>,
  options?: Parameters<ReturnType<typeof client.news.news_items>['get']>[0],
) {
  return {
    queryKey: computed(() => getNewsNewsItemsNewsItemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.news
        .news_items(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.news_items>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNewsNewsItemsNewsItemIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNewsNewsItemsNewsItemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.news
          .news_items(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>) {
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
      const { data, error } = await client.news.news_items(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>) {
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
      const { data, error } = await client.news.news_items(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.news_items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.newsfeeds>[0]>,
  options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['news', '/news/newsfeeds/{newsfeed_id}/items', toValue(params), keyArgs] as const
}

export function getNewsNewsfeedsNewsfeedIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.news.newsfeeds>[0]>,
  options?: Parameters<ReturnType<typeof client.news.newsfeeds>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getNewsNewsfeedsNewsfeedIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.news
        .newsfeeds(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.newsfeeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNewsNewsfeedsNewsfeedIdItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNewsNewsfeedsNewsfeedIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.news
          .newsfeeds(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getNewsNewsfeedsQueryOptions(
  options?: Parameters<typeof client.news.newsfeeds.get>[0],
) {
  return {
    queryKey: getNewsNewsfeedsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.news.newsfeeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewsNewsfeeds<
  TData = Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.news.newsfeeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.news.newsfeeds.get>>, { error: null }>['data'],
          ReturnType<typeof getNewsNewsfeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.news.newsfeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewsNewsfeedsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.news.newsfeeds.get({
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

export function getNewsNewsfeedsNewsfeedIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.news.newsfeeds>[0]>,
) {
  return ['news', '/news/newsfeeds/{newsfeed_id}', toValue(params)] as const
}

export function getNewsNewsfeedsNewsfeedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.news.newsfeeds>[0]>,
  options?: Parameters<ReturnType<typeof client.news.newsfeeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getNewsNewsfeedsNewsfeedIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.news
        .newsfeeds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.news.newsfeeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.news.newsfeeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNewsNewsfeedsNewsfeedIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNewsNewsfeedsNewsfeedIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.news
          .newsfeeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotesNoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notes>[0]>,
) {
  return ['notes', '/notes/{note_id}', toValue(params)] as const
}

export function getNotesNoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notes>[0]>,
  options?: Parameters<ReturnType<typeof client.notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotesNoteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotesNoteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotesNoteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteNotesNoteIdMutationKey() {
  return ['notes', '/notes/{note_id}', 'DELETE'] as const
}

export function getDeleteNotesNoteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notes>[0]>) {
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
      const { data, error } = await client.notes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotesNoteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSegmentsQueryOptions(options?: Parameters<typeof client.segments.get>[0]) {
  return {
    queryKey: getSegmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSegments<
  TData = Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.segments.get>>, { error: null }>['data'],
          ReturnType<typeof getSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSegmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.segments.get({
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

export function getSegmentsSegmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.segments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['segments', '/segments/{segment_id}', toValue(params), keyArgs] as const
}

export function getSegmentsSegmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.segments>['get']>[0],
) {
  return {
    queryKey: computed(() => getSegmentsSegmentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .segments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.segments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.segments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSegmentsSegmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSegmentsSegmentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .segments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionTypesQueryKey() {
  return ['subscription_types', '/subscription_types'] as const
}

export function getSubscriptionTypesQueryOptions(
  options?: Parameters<typeof client.subscription_types.get>[0],
) {
  return {
    queryKey: getSubscriptionTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscription_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscription_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscription_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscription_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscription_types.get({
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

export function getSubscriptionTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subscription_types>[0]>,
) {
  return ['subscription_types', '/subscription_types/{id}', toValue(params)] as const
}

export function getSubscriptionTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscription_types>[0]>,
  options?: Parameters<ReturnType<typeof client.subscription_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscription_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscription_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscription_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscription_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getCallsQueryOptions(options?: Parameters<typeof client.calls.get>[0]) {
  return {
    queryKey: getCallsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCalls<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
          ReturnType<typeof getCallsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCallsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calls.get({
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

export function getCallsCallIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
) {
  return ['calls', '/calls/{call_id}', toValue(params)] as const
}

export function getCallsCallIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: Parameters<ReturnType<typeof client.calls>['get']>[0],
) {
  return {
    queryKey: computed(() => getCallsCallIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calls(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCallsCallId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCallsCallIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCallsCallIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calls(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCallsCallIdRecordingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
) {
  return ['calls', '/calls/{call_id}/recording', toValue(params)] as const
}

export function getCallsCallIdRecordingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: Parameters<ReturnType<typeof client.calls>['recording']['get']>[0],
) {
  return {
    queryKey: computed(() => getCallsCallIdRecordingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calls(toValue(params))
        .recording.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['recording']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCallsCallIdRecordingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCallsCallIdRecordingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calls(toValue(params))
          .recording.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCallsIdTranscriptQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
) {
  return ['calls', '/calls/{id}/transcript', toValue(params)] as const
}

export function getCallsIdTranscriptQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: Parameters<ReturnType<typeof client.calls>['transcript']['get']>[0],
) {
  return {
    queryKey: computed(() => getCallsIdTranscriptQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .calls(toValue(params))
        .transcript.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.calls>['transcript']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCallsIdTranscriptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.calls>['transcript']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCallsIdTranscriptQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .calls(toValue(params))
          .transcript.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calls.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calls.search.post>[0]
            options?: Parameters<typeof client.calls.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getTagsTagIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return ['tags', '/tags/{tag_id}', toValue(params)] as const
}

export function getTagsTagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTagId<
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
          ReturnType<typeof getTagsTagIdQueryKey>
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
      queryKey: computed(() => getTagsTagIdQueryKey(params)),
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

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tag_id}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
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
    mutationKey: getDeleteTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagId<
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

export function getTeamsQueryOptions(options?: Parameters<typeof client.teams.get>[0]) {
  return {
    queryKey: getTeamsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.get({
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

export function getTeamsTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{team_id}', toValue(params)] as const
}

export function getTeamsTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamId<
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
          ReturnType<typeof getTeamsTeamIdQueryKey>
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
      queryKey: computed(() => getTeamsTeamIdQueryKey(params)),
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

export function getTeamsTeamIdMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{team_id}/metrics', toValue(params), keyArgs] as const
}

export function getTeamsTeamIdMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTicketStatesQueryKey() {
  return ['ticket_states', '/ticket_states'] as const
}

export function getTicketStatesQueryOptions(
  options?: Parameters<typeof client.ticket_states.get>[0],
) {
  return {
    queryKey: getTicketStatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ticket_states.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTicketStates<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_states.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ticket_states.get>>, { error: null }>['data'],
          ReturnType<typeof getTicketStatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTicketStatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ticket_states.get({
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

export function getPostTicketTypesTicketTypeIdAttributesMutationKey() {
  return ['ticket_types', '/ticket_types/{ticket_type_id}/attributes', 'POST'] as const
}

export function getPostTicketTypesTicketTypeIdAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ticket_types>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>) {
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
      const { data, error } = await client
        .ticket_types(toValue(params))
        .attributes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ticket_types>['attributes']>[0]>,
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
        .ticket_types(toValue(params))
        .attributes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ticket_types>['attributes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTicketTypesQueryOptions(
  options?: Parameters<typeof client.ticket_types.get>[0],
) {
  return {
    queryKey: getTicketTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ticket_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTicketTypes<
  TData = Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ticket_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ticket_types.get>>, { error: null }>['data'],
          ReturnType<typeof getTicketTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ticket_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTicketTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ticket_types.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ticket_types.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ticket_types.post>[0]
            options?: Parameters<typeof client.ticket_types.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
) {
  return ['ticket_types', '/ticket_types/{ticket_type_id}', toValue(params)] as const
}

export function getTicketTypesTicketTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
  options?: Parameters<ReturnType<typeof client.ticket_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getTicketTypesTicketTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ticket_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ticket_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTicketTypesTicketTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTicketTypesTicketTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ticket_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>) {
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
      const { data, error } = await client.ticket_types(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ticket_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>) {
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
      const { data, error } = await client.tickets(toValue(params)).reply.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>) {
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
      const { data, error } = await client.tickets(toValue(params)).tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tickets>['tags']>[0]>,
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
      const { data, error } = await client
        .tickets(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tickets>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>) {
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
      const { data, error } = await client
        .tickets(toValue(params))
        .linked_conversations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.tickets>['linked_conversations']>[0]
  >,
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
        .tickets(toValue(params))
        .linked_conversations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.tickets>['linked_conversations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tickets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tickets.post>[0]
            options?: Parameters<typeof client.tickets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tickets.enqueue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tickets.enqueue.post>[0]
            options?: Parameters<typeof client.tickets.enqueue.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getTicketsTicketIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
) {
  return ['tickets', '/tickets/{ticket_id}', toValue(params)] as const
}

export function getTicketsTicketIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: Parameters<ReturnType<typeof client.tickets>['get']>[0],
) {
  return {
    queryKey: computed(() => getTicketsTicketIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tickets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTicketsTicketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tickets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTicketsTicketIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tickets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTicketsTicketIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tickets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTicketsTicketIdMutationKey() {
  return ['tickets', '/tickets/{ticket_id}', 'PUT'] as const
}

export function getPutTicketsTicketIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>) {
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
      const { data, error } = await client.tickets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTicketsTicketId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>) {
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
      const { data, error } = await client.tickets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTicketsTicketId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tickets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>) {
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
      const { data, error } = await client.tickets(toValue(params)).change_type.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tickets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tickets.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tickets.search.post>[0]
            options?: Parameters<typeof client.tickets.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getVisitorsQueryOptions(options: Parameters<typeof client.visitors.get>[0]) {
  return {
    queryKey: getVisitorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.visitors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVisitors<
  TData = Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.visitors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.visitors.get>>, { error: null }>['data'],
          ReturnType<typeof getVisitorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.visitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVisitorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.visitors.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.visitors.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.visitors.put>[0]
            options?: Parameters<typeof client.visitors.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getBrandsQueryOptions(options?: Parameters<typeof client.brands.get>[0]) {
  return {
    queryKey: getBrandsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.brands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrands<
  TData = Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.brands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.brands.get>>, { error: null }>['data'],
          ReturnType<typeof getBrandsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.brands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrandsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.brands.get({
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

export function getBrandsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.brands>[0]>) {
  return ['brands', '/brands/{id}', toValue(params)] as const
}

export function getBrandsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.brands>[0]>,
  options?: Parameters<ReturnType<typeof client.brands>['get']>[0],
) {
  return {
    queryKey: computed(() => getBrandsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .brands(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBrandsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.brands>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.brands>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBrandsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.brands>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBrandsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .brands(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailsQueryKey() {
  return ['emails', '/emails'] as const
}

export function getEmailsQueryOptions(options?: Parameters<typeof client.emails.get>[0]) {
  return {
    queryKey: getEmailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmails<
  TData = Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.emails.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emails.get({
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

export function getEmailsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>) {
  return ['emails', '/emails/{id}', toValue(params)] as const
}

export function getEmailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emails(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emails(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.collect>[0]>,
) {
  return ['fin_voice', '/fin_voice/collect/{id}', toValue(params)] as const
}

export function getFinVoiceCollectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.collect>[0]>,
  options?: Parameters<ReturnType<typeof client.fin_voice.collect>['get']>[0],
) {
  return {
    queryKey: computed(() => getFinVoiceCollectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fin_voice
        .collect(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.collect>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.collect>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinVoiceCollectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fin_voice.collect>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFinVoiceCollectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fin_voice
          .collect(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFinVoiceExternalIdExternalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.external_id>[0]>,
) {
  return ['fin_voice', '/fin_voice/external_id/{external_id}', toValue(params)] as const
}

export function getFinVoiceExternalIdExternalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.external_id>[0]>,
  options?: Parameters<ReturnType<typeof client.fin_voice.external_id>['get']>[0],
) {
  return {
    queryKey: computed(() => getFinVoiceExternalIdExternalIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fin_voice
        .external_id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.external_id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.external_id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinVoiceExternalIdExternalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFinVoiceExternalIdExternalIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fin_voice
          .external_id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFinVoicePhoneNumberPhoneNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.phone_number>[0]>,
) {
  return ['fin_voice', '/fin_voice/phone_number/{phone_number}', toValue(params)] as const
}

export function getFinVoicePhoneNumberPhoneNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.phone_number>[0]>,
  options?: Parameters<ReturnType<typeof client.fin_voice.phone_number>['get']>[0],
) {
  return {
    queryKey: computed(() => getFinVoicePhoneNumberPhoneNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fin_voice
        .phone_number(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.phone_number>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.phone_number>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinVoicePhoneNumberPhoneNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFinVoicePhoneNumberPhoneNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fin_voice
          .phone_number(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFinVoiceConversationConversationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.conversation>[0]>,
) {
  return ['fin_voice', '/fin_voice/conversation/{conversation_id}', toValue(params)] as const
}

export function getFinVoiceConversationConversationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.conversation>[0]>,
  options?: Parameters<ReturnType<typeof client.fin_voice.conversation>['get']>[0],
) {
  return {
    queryKey: computed(() => getFinVoiceConversationConversationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fin_voice
        .conversation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.fin_voice.conversation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fin_voice.conversation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinVoiceConversationConversationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFinVoiceConversationConversationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fin_voice
          .conversation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportWorkflowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.export.workflows>[0]>,
) {
  return ['export', '/export/workflows/{id}', toValue(params)] as const
}

export function getExportWorkflowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.export.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.export.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportWorkflowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.export
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export.workflows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportWorkflowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.export.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExportWorkflowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.export
          .workflows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
