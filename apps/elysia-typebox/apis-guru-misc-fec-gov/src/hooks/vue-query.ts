import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAuditCaseKey() {
  return ['audit-case'] as const
}

export function getAuditCategoryKey() {
  return ['audit-category'] as const
}

export function getAuditPrimaryCategoryKey() {
  return ['audit-primary-category'] as const
}

export function getCalendarDatesKey() {
  return ['calendar-dates'] as const
}

export function getCandidateKey() {
  return ['candidate'] as const
}

export function getCandidatesKey() {
  return ['candidates'] as const
}

export function getCommitteeKey() {
  return ['committee'] as const
}

export function getCommitteesKey() {
  return ['committees'] as const
}

export function getCommunicationCostsKey() {
  return ['communication_costs'] as const
}

export function getEfileKey() {
  return ['efile'] as const
}

export function getElectionDatesKey() {
  return ['election-dates'] as const
}

export function getElectioneeringKey() {
  return ['electioneering'] as const
}

export function getElectionsKey() {
  return ['elections'] as const
}

export function getFilingsKey() {
  return ['filings'] as const
}

export function getLegalKey() {
  return ['legal'] as const
}

export function getNamesKey() {
  return ['names'] as const
}

export function getOperationsLogKey() {
  return ['operations-log'] as const
}

export function getPresidentialKey() {
  return ['presidential'] as const
}

export function getRadAnalystKey() {
  return ['rad-analyst'] as const
}

export function getReportingDatesKey() {
  return ['reporting-dates'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getSchedulesKey() {
  return ['schedules'] as const
}

export function getStateElectionOfficeKey() {
  return ['state-election-office'] as const
}

export function getTotalsKey() {
  return ['totals'] as const
}

export function getAuditCaseIndexQueryKey(
  options: Parameters<(typeof client)['audit-case']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit-case', '/audit-case/', keyArgs] as const
}

export function getAuditCaseIndexQueryOptions(
  options: Parameters<(typeof client)['audit-case']['get']>[0],
) {
  return {
    queryKey: getAuditCaseIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['audit-case'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuditCaseIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-case']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-case']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['audit-case']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['audit-case']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuditCaseIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-case']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuditCaseIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['audit-case'].get({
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

export function getAuditCategoryIndexQueryKey(
  options: Parameters<(typeof client)['audit-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit-category', '/audit-category/', keyArgs] as const
}

export function getAuditCategoryIndexQueryOptions(
  options: Parameters<(typeof client)['audit-category']['get']>[0],
) {
  return {
    queryKey: getAuditCategoryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['audit-category'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuditCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-category']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuditCategoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuditCategoryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['audit-category'].get({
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

export function getAuditPrimaryCategoryIndexQueryKey(
  options: Parameters<(typeof client)['audit-primary-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit-primary-category', '/audit-primary-category/', keyArgs] as const
}

export function getAuditPrimaryCategoryIndexQueryOptions(
  options: Parameters<(typeof client)['audit-primary-category']['get']>[0],
) {
  return {
    queryKey: getAuditPrimaryCategoryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['audit-primary-category'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuditPrimaryCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuditPrimaryCategoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-primary-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuditPrimaryCategoryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['audit-primary-category'].get({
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

export function getCalendarDatesIndexQueryKey(
  options: Parameters<(typeof client)['calendar-dates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendar-dates', '/calendar-dates/', keyArgs] as const
}

export function getCalendarDatesIndexQueryOptions(
  options: Parameters<(typeof client)['calendar-dates']['get']>[0],
) {
  return {
    queryKey: getCalendarDatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['calendar-dates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarDatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calendar-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCalendarDatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['calendar-dates'].get({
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

export function getCalendarDatesExportIndexQueryKey(
  options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendar-dates', '/calendar-dates/export/', keyArgs] as const
}

export function getCalendarDatesExportIndexQueryOptions(
  options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0],
) {
  return {
    queryKey: getCalendarDatesExportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['calendar-dates'].export.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCalendarDatesExportIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarDatesExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCalendarDatesExportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['calendar-dates'].export.get({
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

export function getCandidateCandidateIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/', toValue(params), keyArgs] as const
}

export function getCandidateCandidateIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['get']>[0],
) {
  return {
    queryKey: computed(() => getCandidateCandidateIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCandidateCandidateIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdCommitteesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/committees/', toValue(params), keyArgs] as const
}

export function getCandidateCandidateIdCommitteesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['committees']['get']>[0],
) {
  return {
    queryKey: computed(() => getCandidateCandidateIdCommitteesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .committees.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdCommitteesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdCommitteesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCandidateCandidateIdCommitteesIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .committees.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdCommitteesHistoryIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['committees']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'candidate',
    '/candidate/{candidate_id}/committees/history/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCandidateCandidateIdCommitteesHistoryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['committees']['history']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCandidateCandidateIdCommitteesHistoryIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .committees.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdCommitteesHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdCommitteesHistoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['committees']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCandidateCandidateIdCommitteesHistoryIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .committees.history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'candidate',
    '/candidate/{candidate_id}/committees/history/{cycle}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCandidateCandidateIdCommitteesHistoryCycleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .committees.history(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdCommitteesHistoryCycleIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .committees.history(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdFilingsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['filings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/filings/', toValue(params), keyArgs] as const
}

export function getCandidateCandidateIdFilingsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['filings']['get']>[0],
) {
  return {
    queryKey: computed(() => getCandidateCandidateIdFilingsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .filings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdFilingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdFilingsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['filings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCandidateCandidateIdFilingsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .filings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdHistoryIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/history/', toValue(params), keyArgs] as const
}

export function getCandidateCandidateIdHistoryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getCandidateCandidateIdHistoryIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdHistoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCandidateCandidateIdHistoryIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdHistoryCycleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.candidate>['history']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'candidate',
    '/candidate/{candidate_id}/history/{cycle}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCandidateCandidateIdHistoryCycleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.candidate>['history']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCandidateCandidateIdHistoryCycleIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .history(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdHistoryCycleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.candidate>['history']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdHistoryCycleIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCandidateCandidateIdHistoryCycleIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .history(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidateCandidateIdTotalsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['totals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/totals/', toValue(params), keyArgs] as const
}

export function getCandidateCandidateIdTotalsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: Parameters<ReturnType<typeof client.candidate>['totals']['get']>[0],
) {
  return {
    queryKey: computed(() => getCandidateCandidateIdTotalsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .candidate(toValue(params))
        .totals.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCandidateCandidateIdTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.candidate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidateCandidateIdTotalsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['totals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCandidateCandidateIdTotalsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .candidate(toValue(params))
          .totals.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCandidatesIndexQueryKey(options: Parameters<typeof client.candidates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/', keyArgs] as const
}

export function getCandidatesIndexQueryOptions(
  options: Parameters<typeof client.candidates.get>[0],
) {
  return {
    queryKey: getCandidatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.candidates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
          ReturnType<typeof getCandidatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCandidatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.candidates.get({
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

export function getCandidatesSearchIndexQueryKey(
  options: Parameters<typeof client.candidates.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/search/', keyArgs] as const
}

export function getCandidatesSearchIndexQueryOptions(
  options: Parameters<typeof client.candidates.search.get>[0],
) {
  return {
    queryKey: getCandidatesSearchIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.candidates.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCandidatesSearchIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.candidates.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.candidates.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidatesSearchIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCandidatesSearchIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.candidates.search.get({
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

export function getCandidatesTotalsIndexQueryKey(
  options: Parameters<typeof client.candidates.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/totals/', keyArgs] as const
}

export function getCandidatesTotalsIndexQueryOptions(
  options: Parameters<typeof client.candidates.totals.get>[0],
) {
  return {
    queryKey: getCandidatesTotalsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.candidates.totals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCandidatesTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.totals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidatesTotalsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCandidatesTotalsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.candidates.totals.get({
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

export function getCandidatesTotalsAggregatesIndexQueryKey(
  options: Parameters<typeof client.candidates.totals.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/totals/aggregates/', keyArgs] as const
}

export function getCandidatesTotalsAggregatesIndexQueryOptions(
  options: Parameters<typeof client.candidates.totals.aggregates.get>[0],
) {
  return {
    queryKey: getCandidatesTotalsAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.candidates.totals.aggregates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCandidatesTotalsAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidatesTotalsAggregatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCandidatesTotalsAggregatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.candidates.totals.aggregates.get({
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

export function getCandidatesTotalsByOfficeIndexQueryKey(
  options: Parameters<typeof client.candidates.totals.by_office.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/totals/by_office/', keyArgs] as const
}

export function getCandidatesTotalsByOfficeIndexQueryOptions(
  options: Parameters<typeof client.candidates.totals.by_office.get>[0],
) {
  return {
    queryKey: getCandidatesTotalsByOfficeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.candidates.totals.by_office.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCandidatesTotalsByOfficeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidatesTotalsByOfficeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.by_office.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCandidatesTotalsByOfficeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.candidates.totals.by_office.get({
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

export function getCandidatesTotalsByOfficeByPartyIndexQueryKey(
  options: Parameters<typeof client.candidates.totals.by_office.by_party.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/totals/by_office/by_party/', keyArgs] as const
}

export function getCandidatesTotalsByOfficeByPartyIndexQueryOptions(
  options: Parameters<typeof client.candidates.totals.by_office.by_party.get>[0],
) {
  return {
    queryKey: getCandidatesTotalsByOfficeByPartyIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.candidates.totals.by_office.by_party.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCandidatesTotalsByOfficeByPartyIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCandidatesTotalsByOfficeByPartyIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.by_office.by_party.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCandidatesTotalsByOfficeByPartyIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.candidates.totals.by_office.by_party.get({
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

export function getCommitteeCommitteeIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/', toValue(params), keyArgs] as const
}

export function getCommitteeCommitteeIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCommitteeIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeCommitteeIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdCandidatesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['candidates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/candidates/', toValue(params), keyArgs] as const
}

export function getCommitteeCommitteeIdCandidatesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['candidates']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCommitteeIdCandidatesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .candidates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdCandidatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdCandidatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['candidates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeCommitteeIdCandidatesIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .candidates.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['candidates']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{committee_id}/candidates/history/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCommitteeCommitteeIdCandidatesHistoryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['candidates']['history']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .candidates.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdCandidatesHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['candidates']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .candidates.history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{committee_id}/candidates/history/{cycle}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .candidates.history(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdCandidatesHistoryCycleIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .candidates.history(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdFilingsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['filings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/filings/', toValue(params), keyArgs] as const
}

export function getCommitteeCommitteeIdFilingsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['filings']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCommitteeIdFilingsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .filings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdFilingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdFilingsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['filings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeCommitteeIdFilingsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .filings.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdHistoryIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/history/', toValue(params), keyArgs] as const
}

export function getCommitteeCommitteeIdHistoryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCommitteeIdHistoryIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdHistoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeCommitteeIdHistoryIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdHistoryCycleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>['history']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.committee>['history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{committee_id}/history/{cycle}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeCommitteeIdHistoryCycleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>['history']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.committee>['history']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeCommitteeIdHistoryCycleIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .history(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdHistoryCycleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>['history']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdHistoryCycleIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.committee>['history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeCommitteeIdHistoryCycleIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .history(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdReportsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/reports/', toValue(params), keyArgs] as const
}

export function getCommitteeCommitteeIdReportsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['reports']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCommitteeIdReportsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdReportsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdReportsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeCommitteeIdReportsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .reports.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdTotalsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['totals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/totals/', toValue(params), keyArgs] as const
}

export function getCommitteeCommitteeIdTotalsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: Parameters<ReturnType<typeof client.committee>['totals']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCommitteeIdTotalsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .totals.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCommitteeIdTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCommitteeIdTotalsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['totals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeCommitteeIdTotalsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .totals.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteesIndexQueryKey(options: Parameters<typeof client.committees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committees', '/committees/', keyArgs] as const
}

export function getCommitteesIndexQueryOptions(
  options: Parameters<typeof client.committees.get>[0],
) {
  return {
    queryKey: getCommitteesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.committees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
          ReturnType<typeof getCommitteesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommitteesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.committees.get({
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

export function getCommunicationCostsIndexQueryKey(
  options: Parameters<typeof client.communication_costs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['communication_costs', '/communication_costs/', keyArgs] as const
}

export function getCommunicationCostsIndexQueryOptions(
  options: Parameters<typeof client.communication_costs.get>[0],
) {
  return {
    queryKey: getCommunicationCostsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.communication_costs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommunicationCostsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.communication_costs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommunicationCostsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommunicationCostsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.communication_costs.get({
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

export function getCommunicationCostsAggregatesIndexQueryKey(
  options: Parameters<typeof client.communication_costs.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['communication_costs', '/communication_costs/aggregates/', keyArgs] as const
}

export function getCommunicationCostsAggregatesIndexQueryOptions(
  options: Parameters<typeof client.communication_costs.aggregates.get>[0],
) {
  return {
    queryKey: getCommunicationCostsAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.communication_costs.aggregates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommunicationCostsAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommunicationCostsAggregatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommunicationCostsAggregatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.communication_costs.aggregates.get({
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

export function getCommunicationCostsByCandidateIndexQueryKey(
  options: Parameters<typeof client.communication_costs.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['communication_costs', '/communication_costs/by_candidate/', keyArgs] as const
}

export function getCommunicationCostsByCandidateIndexQueryOptions(
  options: Parameters<typeof client.communication_costs.by_candidate.get>[0],
) {
  return {
    queryKey: getCommunicationCostsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.communication_costs.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommunicationCostsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommunicationCostsByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommunicationCostsByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.communication_costs.by_candidate.get({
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

export function getCommunicationCostsTotalsByCandidateIndexQueryKey(
  options: Parameters<typeof client.communication_costs.totals.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['communication_costs', '/communication_costs/totals/by_candidate/', keyArgs] as const
}

export function getCommunicationCostsTotalsByCandidateIndexQueryOptions(
  options: Parameters<typeof client.communication_costs.totals.by_candidate.get>[0],
) {
  return {
    queryKey: getCommunicationCostsTotalsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.communication_costs.totals.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommunicationCostsTotalsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommunicationCostsTotalsByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.totals.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommunicationCostsTotalsByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.communication_costs.totals.by_candidate.get({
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

export function getEfileFilingsIndexQueryKey(
  options: Parameters<typeof client.efile.filings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['efile', '/efile/filings/', keyArgs] as const
}

export function getEfileFilingsIndexQueryOptions(
  options: Parameters<typeof client.efile.filings.get>[0],
) {
  return {
    queryKey: getEfileFilingsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.efile.filings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEfileFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.efile.filings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
          ReturnType<typeof getEfileFilingsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.efile.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEfileFilingsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.efile.filings.get({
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

export function getEfileReportsHouseSenateIndexQueryKey(
  options: Parameters<(typeof client.efile.reports)['house-senate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['efile', '/efile/reports/house-senate/', keyArgs] as const
}

export function getEfileReportsHouseSenateIndexQueryOptions(
  options: Parameters<(typeof client.efile.reports)['house-senate']['get']>[0],
) {
  return {
    queryKey: getEfileReportsHouseSenateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.efile.reports['house-senate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEfileReportsHouseSenateIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEfileReportsHouseSenateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.efile.reports)['house-senate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEfileReportsHouseSenateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.efile.reports['house-senate'].get({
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

export function getEfileReportsPacPartyIndexQueryKey(
  options: Parameters<(typeof client.efile.reports)['pac-party']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['efile', '/efile/reports/pac-party/', keyArgs] as const
}

export function getEfileReportsPacPartyIndexQueryOptions(
  options: Parameters<(typeof client.efile.reports)['pac-party']['get']>[0],
) {
  return {
    queryKey: getEfileReportsPacPartyIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.efile.reports['pac-party'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEfileReportsPacPartyIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEfileReportsPacPartyIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.efile.reports)['pac-party']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEfileReportsPacPartyIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.efile.reports['pac-party'].get({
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

export function getEfileReportsPresidentialIndexQueryKey(
  options: Parameters<typeof client.efile.reports.presidential.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['efile', '/efile/reports/presidential/', keyArgs] as const
}

export function getEfileReportsPresidentialIndexQueryOptions(
  options: Parameters<typeof client.efile.reports.presidential.get>[0],
) {
  return {
    queryKey: getEfileReportsPresidentialIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.efile.reports.presidential.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEfileReportsPresidentialIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.efile.reports.presidential.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEfileReportsPresidentialIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.efile.reports.presidential.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEfileReportsPresidentialIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.efile.reports.presidential.get({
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

export function getElectionDatesIndexQueryKey(
  options: Parameters<(typeof client)['election-dates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['election-dates', '/election-dates/', keyArgs] as const
}

export function getElectionDatesIndexQueryOptions(
  options: Parameters<(typeof client)['election-dates']['get']>[0],
) {
  return {
    queryKey: getElectionDatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['election-dates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectionDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['election-dates']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getElectionDatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['election-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectionDatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['election-dates'].get({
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

export function getElectioneeringIndexQueryKey(
  options: Parameters<typeof client.electioneering.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['electioneering', '/electioneering/', keyArgs] as const
}

export function getElectioneeringIndexQueryOptions(
  options: Parameters<typeof client.electioneering.get>[0],
) {
  return {
    queryKey: getElectioneeringIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.electioneering.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectioneeringIndex<
  TData = Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
          ReturnType<typeof getElectioneeringIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectioneeringIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.electioneering.get({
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

export function getElectioneeringAggregatesIndexQueryKey(
  options: Parameters<typeof client.electioneering.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['electioneering', '/electioneering/aggregates/', keyArgs] as const
}

export function getElectioneeringAggregatesIndexQueryOptions(
  options: Parameters<typeof client.electioneering.aggregates.get>[0],
) {
  return {
    queryKey: getElectioneeringAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.electioneering.aggregates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectioneeringAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.aggregates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getElectioneeringAggregatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectioneeringAggregatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.electioneering.aggregates.get({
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

export function getElectioneeringByCandidateIndexQueryKey(
  options: Parameters<typeof client.electioneering.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['electioneering', '/electioneering/by_candidate/', keyArgs] as const
}

export function getElectioneeringByCandidateIndexQueryOptions(
  options: Parameters<typeof client.electioneering.by_candidate.get>[0],
) {
  return {
    queryKey: getElectioneeringByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.electioneering.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectioneeringByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getElectioneeringByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectioneeringByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.electioneering.by_candidate.get({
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

export function getElectioneeringTotalsByCandidateIndexQueryKey(
  options: Parameters<typeof client.electioneering.totals.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['electioneering', '/electioneering/totals/by_candidate/', keyArgs] as const
}

export function getElectioneeringTotalsByCandidateIndexQueryOptions(
  options: Parameters<typeof client.electioneering.totals.by_candidate.get>[0],
) {
  return {
    queryKey: getElectioneeringTotalsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.electioneering.totals.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectioneeringTotalsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getElectioneeringTotalsByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.totals.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectioneeringTotalsByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.electioneering.totals.by_candidate.get({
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

export function getElectionsIndexQueryKey(options: Parameters<typeof client.elections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['elections', '/elections/', keyArgs] as const
}

export function getElectionsIndexQueryOptions(options: Parameters<typeof client.elections.get>[0]) {
  return {
    queryKey: getElectionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.elections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
          ReturnType<typeof getElectionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.elections.get({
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

export function getElectionsSearchIndexQueryKey(
  options: Parameters<typeof client.elections.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['elections', '/elections/search/', keyArgs] as const
}

export function getElectionsSearchIndexQueryOptions(
  options: Parameters<typeof client.elections.search.get>[0],
) {
  return {
    queryKey: getElectionsSearchIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.elections.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectionsSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
          ReturnType<typeof getElectionsSearchIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectionsSearchIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.elections.search.get({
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

export function getElectionsSummaryIndexQueryKey(
  options: Parameters<typeof client.elections.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['elections', '/elections/summary/', keyArgs] as const
}

export function getElectionsSummaryIndexQueryOptions(
  options: Parameters<typeof client.elections.summary.get>[0],
) {
  return {
    queryKey: getElectionsSummaryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.elections.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useElectionsSummaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.elections.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.summary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.elections.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.elections.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getElectionsSummaryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getElectionsSummaryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.elections.summary.get({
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

export function getFilingsIndexQueryKey(options: Parameters<typeof client.filings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['filings', '/filings/', keyArgs] as const
}

export function getFilingsIndexQueryOptions(options: Parameters<typeof client.filings.get>[0]) {
  return {
    queryKey: getFilingsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.filings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
          ReturnType<typeof getFilingsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilingsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.filings.get({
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

export function getLegalSearchIndexQueryKey(
  options: Parameters<typeof client.legal.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal', '/legal/search/', keyArgs] as const
}

export function getLegalSearchIndexQueryOptions(
  options: Parameters<typeof client.legal.search.get>[0],
) {
  return {
    queryKey: getLegalSearchIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.legal.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLegalSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
          ReturnType<typeof getLegalSearchIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLegalSearchIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.legal.search.get({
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

export function getNamesAuditCandidatesIndexQueryKey(
  options: Parameters<typeof client.names.audit_candidates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/audit_candidates/', keyArgs] as const
}

export function getNamesAuditCandidatesIndexQueryOptions(
  options: Parameters<typeof client.names.audit_candidates.get>[0],
) {
  return {
    queryKey: getNamesAuditCandidatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.audit_candidates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesAuditCandidatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNamesAuditCandidatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.audit_candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesAuditCandidatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.audit_candidates.get({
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

export function getNamesAuditCommitteesIndexQueryKey(
  options: Parameters<typeof client.names.audit_committees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/audit_committees/', keyArgs] as const
}

export function getNamesAuditCommitteesIndexQueryOptions(
  options: Parameters<typeof client.names.audit_committees.get>[0],
) {
  return {
    queryKey: getNamesAuditCommitteesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.audit_committees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesAuditCommitteesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_committees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.names.audit_committees.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.names.audit_committees.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNamesAuditCommitteesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.audit_committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesAuditCommitteesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.audit_committees.get({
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

export function getNamesCandidatesIndexQueryKey(
  options: Parameters<typeof client.names.candidates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/candidates/', keyArgs] as const
}

export function getNamesCandidatesIndexQueryOptions(
  options: Parameters<typeof client.names.candidates.get>[0],
) {
  return {
    queryKey: getNamesCandidatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.candidates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesCandidatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesCandidatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.candidates.get({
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

export function getNamesCommitteesIndexQueryKey(
  options: Parameters<typeof client.names.committees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/committees/', keyArgs] as const
}

export function getNamesCommitteesIndexQueryOptions(
  options: Parameters<typeof client.names.committees.get>[0],
) {
  return {
    queryKey: getNamesCommitteesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.committees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNamesCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesCommitteesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesCommitteesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.committees.get({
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

export function getOperationsLogIndexQueryKey(
  options: Parameters<(typeof client)['operations-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operations-log', '/operations-log/', keyArgs] as const
}

export function getOperationsLogIndexQueryOptions(
  options: Parameters<(typeof client)['operations-log']['get']>[0],
) {
  return {
    queryKey: getOperationsLogIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['operations-log'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsLogIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operations-log']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsLogIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['operations-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationsLogIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['operations-log'].get({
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

export function getPresidentialContributionsByCandidateIndexQueryKey(
  options: Parameters<typeof client.presidential.contributions.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presidential', '/presidential/contributions/by_candidate/', keyArgs] as const
}

export function getPresidentialContributionsByCandidateIndexQueryOptions(
  options: Parameters<typeof client.presidential.contributions.by_candidate.get>[0],
) {
  return {
    queryKey: getPresidentialContributionsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.presidential.contributions.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePresidentialContributionsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPresidentialContributionsByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.contributions.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPresidentialContributionsByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.presidential.contributions.by_candidate.get({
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

export function getPresidentialContributionsBySizeIndexQueryKey(
  options: Parameters<typeof client.presidential.contributions.by_size.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presidential', '/presidential/contributions/by_size/', keyArgs] as const
}

export function getPresidentialContributionsBySizeIndexQueryOptions(
  options: Parameters<typeof client.presidential.contributions.by_size.get>[0],
) {
  return {
    queryKey: getPresidentialContributionsBySizeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.presidential.contributions.by_size.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePresidentialContributionsBySizeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPresidentialContributionsBySizeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.contributions.by_size.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPresidentialContributionsBySizeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.presidential.contributions.by_size.get({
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

export function getPresidentialContributionsByStateIndexQueryKey(
  options: Parameters<typeof client.presidential.contributions.by_state.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presidential', '/presidential/contributions/by_state/', keyArgs] as const
}

export function getPresidentialContributionsByStateIndexQueryOptions(
  options: Parameters<typeof client.presidential.contributions.by_state.get>[0],
) {
  return {
    queryKey: getPresidentialContributionsByStateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.presidential.contributions.by_state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePresidentialContributionsByStateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPresidentialContributionsByStateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.contributions.by_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPresidentialContributionsByStateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.presidential.contributions.by_state.get({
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

export function getPresidentialCoverageEndDateIndexQueryKey(
  options: Parameters<typeof client.presidential.coverage_end_date.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presidential', '/presidential/coverage_end_date/', keyArgs] as const
}

export function getPresidentialCoverageEndDateIndexQueryOptions(
  options: Parameters<typeof client.presidential.coverage_end_date.get>[0],
) {
  return {
    queryKey: getPresidentialCoverageEndDateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.presidential.coverage_end_date.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePresidentialCoverageEndDateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPresidentialCoverageEndDateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.coverage_end_date.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPresidentialCoverageEndDateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.presidential.coverage_end_date.get({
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

export function getPresidentialFinancialSummaryIndexQueryKey(
  options: Parameters<typeof client.presidential.financial_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presidential', '/presidential/financial_summary/', keyArgs] as const
}

export function getPresidentialFinancialSummaryIndexQueryOptions(
  options: Parameters<typeof client.presidential.financial_summary.get>[0],
) {
  return {
    queryKey: getPresidentialFinancialSummaryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.presidential.financial_summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePresidentialFinancialSummaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.financial_summary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPresidentialFinancialSummaryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.financial_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPresidentialFinancialSummaryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.presidential.financial_summary.get({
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

export function getRadAnalystIndexQueryKey(
  options: Parameters<(typeof client)['rad-analyst']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rad-analyst', '/rad-analyst/', keyArgs] as const
}

export function getRadAnalystIndexQueryOptions(
  options: Parameters<(typeof client)['rad-analyst']['get']>[0],
) {
  return {
    queryKey: getRadAnalystIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['rad-analyst'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRadAnalystIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadAnalystIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rad-analyst']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRadAnalystIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['rad-analyst'].get({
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

export function getReportingDatesIndexQueryKey(
  options: Parameters<(typeof client)['reporting-dates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reporting-dates', '/reporting-dates/', keyArgs] as const
}

export function getReportingDatesIndexQueryOptions(
  options: Parameters<(typeof client)['reporting-dates']['get']>[0],
) {
  return {
    queryKey: getReportingDatesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['reporting-dates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportingDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportingDatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reporting-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportingDatesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['reporting-dates'].get({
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

export function getReportsEntityTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/{entity_type}/', toValue(params), keyArgs] as const
}

export function getReportsEntityTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsEntityTypeIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsEntityTypeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsEntityTypeIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchedulesScheduleAIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/', keyArgs] as const
}

export function getSchedulesScheduleAIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_a.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.get({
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

export function getSchedulesScheduleAByEmployerIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_employer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_employer/', keyArgs] as const
}

export function getSchedulesScheduleAByEmployerIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_employer.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByEmployerIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_employer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByEmployerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByEmployerIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_employer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByEmployerIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_employer.get({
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

export function getSchedulesScheduleAByOccupationIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_occupation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_occupation/', keyArgs] as const
}

export function getSchedulesScheduleAByOccupationIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_occupation.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByOccupationIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_occupation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByOccupationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByOccupationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_occupation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByOccupationIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_occupation.get({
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

export function getSchedulesScheduleABySizeIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_size.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_size/', keyArgs] as const
}

export function getSchedulesScheduleABySizeIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_size.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleABySizeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_size.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleABySizeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleABySizeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_size.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleABySizeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_size.get({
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

export function getSchedulesScheduleABySizeByCandidateIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_size.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_size/by_candidate/', keyArgs] as const
}

export function getSchedulesScheduleABySizeByCandidateIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_size.by_candidate.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleABySizeByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_size.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleABySizeByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleABySizeByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_size.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleABySizeByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_size.by_candidate.get({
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

export function getSchedulesScheduleAByStateIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_state.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_state/', keyArgs] as const
}

export function getSchedulesScheduleAByStateIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_state.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByStateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByStateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByStateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByStateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_state.get({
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

export function getSchedulesScheduleAByStateByCandidateIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_state/by_candidate/', keyArgs] as const
}

export function getSchedulesScheduleAByStateByCandidateIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByStateByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_state.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByStateByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByStateByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByStateByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_state.by_candidate.get({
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

export function getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_state/by_candidate/totals/', keyArgs] as const
}

export function getSchedulesScheduleAByStateByCandidateTotalsIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_state.by_candidate.totals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByStateByCandidateTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_state.by_candidate.totals.get({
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

export function getSchedulesScheduleAByStateTotalsIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_state.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_state/totals/', keyArgs] as const
}

export function getSchedulesScheduleAByStateTotalsIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_state.totals.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByStateTotalsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_state.totals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByStateTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByStateTotalsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByStateTotalsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_state.totals.get({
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

export function getSchedulesScheduleAByZipIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_zip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_zip/', keyArgs] as const
}

export function getSchedulesScheduleAByZipIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.by_zip.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAByZipIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.by_zip.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAByZipIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAByZipIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_zip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAByZipIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.by_zip.get({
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

export function getSchedulesScheduleAEfileIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.efile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/efile/', keyArgs] as const
}

export function getSchedulesScheduleAEfileIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_a.efile.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleAEfileIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_a.efile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleAEfileIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleAEfileIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.efile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleAEfileIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_a.efile.get({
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

export function getSchedulesScheduleASubIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_a>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_a>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/{sub_id}/', toValue(params), keyArgs] as const
}

export function getSchedulesScheduleASubIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_a>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_a>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchedulesScheduleASubIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules
        .schedule_a(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleASubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_a>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleASubIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_a>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchedulesScheduleASubIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules
          .schedule_a(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchedulesScheduleBIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_b.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/', keyArgs] as const
}

export function getSchedulesScheduleBIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_b.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleBIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleBIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleBIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleBIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_b.get({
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

export function getSchedulesScheduleBByPurposeIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_b.by_purpose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/by_purpose/', keyArgs] as const
}

export function getSchedulesScheduleBByPurposeIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_b.by_purpose.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleBByPurposeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_b.by_purpose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleBByPurposeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleBByPurposeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.by_purpose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleBByPurposeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_b.by_purpose.get({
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

export function getSchedulesScheduleBByRecipientIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_b.by_recipient.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/by_recipient/', keyArgs] as const
}

export function getSchedulesScheduleBByRecipientIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_b.by_recipient.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleBByRecipientIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_b.by_recipient.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleBByRecipientIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleBByRecipientIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.by_recipient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleBByRecipientIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_b.by_recipient.get({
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

export function getSchedulesScheduleBByRecipientIdIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_b.by_recipient_id.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/by_recipient_id/', keyArgs] as const
}

export function getSchedulesScheduleBByRecipientIdIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_b.by_recipient_id.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleBByRecipientIdIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_b.by_recipient_id.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleBByRecipientIdIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleBByRecipientIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.by_recipient_id.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleBByRecipientIdIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_b.by_recipient_id.get({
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

export function getSchedulesScheduleBEfileIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_b.efile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/efile/', keyArgs] as const
}

export function getSchedulesScheduleBEfileIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_b.efile.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleBEfileIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_b.efile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleBEfileIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleBEfileIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.efile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleBEfileIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_b.efile.get({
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

export function getSchedulesScheduleBSubIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_b>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_b>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/{sub_id}/', toValue(params), keyArgs] as const
}

export function getSchedulesScheduleBSubIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_b>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_b>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchedulesScheduleBSubIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules
        .schedule_b(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleBSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_b>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleBSubIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_b>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchedulesScheduleBSubIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules
          .schedule_b(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchedulesScheduleCIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_c.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_c/', keyArgs] as const
}

export function getSchedulesScheduleCIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_c.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleCIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_c.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleCIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_c.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleCIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_c.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleCIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_c.get({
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

export function getSchedulesScheduleCSubIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_c>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_c>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_c/{sub_id}/', toValue(params), keyArgs] as const
}

export function getSchedulesScheduleCSubIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_c>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_c>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchedulesScheduleCSubIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules
        .schedule_c(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleCSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_c>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleCSubIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_c>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchedulesScheduleCSubIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules
          .schedule_c(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchedulesScheduleDIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_d.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_d/', keyArgs] as const
}

export function getSchedulesScheduleDIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_d.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleDIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_d.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleDIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_d.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleDIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_d.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleDIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_d.get({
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

export function getSchedulesScheduleDSubIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_d>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_d>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_d/{sub_id}/', toValue(params), keyArgs] as const
}

export function getSchedulesScheduleDSubIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_d>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_d>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchedulesScheduleDSubIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules
        .schedule_d(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleDSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_d>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleDSubIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_d>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchedulesScheduleDSubIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules
          .schedule_d(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchedulesScheduleEIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_e.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_e/', keyArgs] as const
}

export function getSchedulesScheduleEIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_e.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleEIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_e.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleEIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_e.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleEIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleEIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_e.get({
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

export function getSchedulesScheduleEByCandidateIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_e.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_e/by_candidate/', keyArgs] as const
}

export function getSchedulesScheduleEByCandidateIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_e.by_candidate.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleEByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_e.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleEByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleEByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleEByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_e.by_candidate.get({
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

export function getSchedulesScheduleEEfileIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_e.efile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_e/efile/', keyArgs] as const
}

export function getSchedulesScheduleEEfileIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_e.efile.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleEEfileIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_e.efile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleEEfileIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleEEfileIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.efile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleEEfileIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_e.efile.get({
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

export function getSchedulesScheduleETotalsByCandidateIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_e.totals.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_e/totals/by_candidate/', keyArgs] as const
}

export function getSchedulesScheduleETotalsByCandidateIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_e.totals.by_candidate.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleETotalsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_e.totals.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleETotalsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleETotalsByCandidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.totals.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleETotalsByCandidateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_e.totals.by_candidate.get({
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

export function getSchedulesScheduleFIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_f.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_f/', keyArgs] as const
}

export function getSchedulesScheduleFIndexQueryOptions(
  options: Parameters<typeof client.schedules.schedule_f.get>[0],
) {
  return {
    queryKey: getSchedulesScheduleFIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules.schedule_f.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleFIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_f.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleFIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_f.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchedulesScheduleFIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules.schedule_f.get({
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

export function getSchedulesScheduleFSubIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_f>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_f>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_f/{sub_id}/', toValue(params), keyArgs] as const
}

export function getSchedulesScheduleFSubIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_f>[0]>,
  options: Parameters<ReturnType<typeof client.schedules.schedule_f>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchedulesScheduleFSubIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedules
        .schedule_f(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchedulesScheduleFSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedules.schedule_f>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchedulesScheduleFSubIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_f>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchedulesScheduleFSubIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedules
          .schedule_f(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStateElectionOfficeIndexQueryKey(
  options: Parameters<(typeof client)['state-election-office']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['state-election-office', '/state-election-office/', keyArgs] as const
}

export function getStateElectionOfficeIndexQueryOptions(
  options: Parameters<(typeof client)['state-election-office']['get']>[0],
) {
  return {
    queryKey: getStateElectionOfficeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['state-election-office'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStateElectionOfficeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['state-election-office']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStateElectionOfficeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['state-election-office']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStateElectionOfficeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['state-election-office'].get({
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

export function getTotalsByEntityIndexQueryKey(
  options: Parameters<typeof client.totals.by_entity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['totals', '/totals/by_entity/', keyArgs] as const
}

export function getTotalsByEntityIndexQueryOptions(
  options: Parameters<typeof client.totals.by_entity.get>[0],
) {
  return {
    queryKey: getTotalsByEntityIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.totals.by_entity.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTotalsByEntityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.by_entity.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
          ReturnType<typeof getTotalsByEntityIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.totals.by_entity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTotalsByEntityIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.totals.by_entity.get({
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

export function getTotalsEntityTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.totals>[0]>,
  options: Parameters<ReturnType<typeof client.totals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['totals', '/totals/{entity_type}/', toValue(params), keyArgs] as const
}

export function getTotalsEntityTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.totals>[0]>,
  options: Parameters<ReturnType<typeof client.totals>['get']>[0],
) {
  return {
    queryKey: computed(() => getTotalsEntityTypeIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .totals(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTotalsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.totals>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTotalsEntityTypeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.totals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTotalsEntityTypeIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .totals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
