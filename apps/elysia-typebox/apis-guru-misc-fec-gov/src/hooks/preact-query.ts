import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getAuditCaseIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-case']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-case']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['audit-case']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['audit-case']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuditCaseIndexQueryKey>
  >({
    queryKey: getAuditCaseIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['audit-case'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['audit-case']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuditCaseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-case']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuditCaseIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditCaseIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-case']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-case']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['audit-case']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuditCaseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-case']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuditCaseIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuditCategoryIndexQueryKey(
  options: Parameters<(typeof client)['audit-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit-category', '/audit-category/', keyArgs] as const
}

export function getAuditCategoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-category']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['audit-category']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['audit-category']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuditCategoryIndexQueryKey>
  >({
    queryKey: getAuditCategoryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['audit-category'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuditCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-category']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuditCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuditPrimaryCategoryIndexQueryKey(
  options: Parameters<(typeof client)['audit-primary-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit-primary-category', '/audit-primary-category/', keyArgs] as const
}

export function getAuditPrimaryCategoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['audit-primary-category']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditPrimaryCategoryIndexQueryKey>
  >({
    queryKey: getAuditPrimaryCategoryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['audit-primary-category'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditPrimaryCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-primary-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuditPrimaryCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditPrimaryCategoryIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditPrimaryCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-primary-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuditPrimaryCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCalendarDatesIndexQueryKey(
  options: Parameters<(typeof client)['calendar-dates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendar-dates', '/calendar-dates/', keyArgs] as const
}

export function getCalendarDatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['calendar-dates']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarDatesIndexQueryKey>
  >({
    queryKey: getCalendarDatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['calendar-dates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calendar-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCalendarDatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCalendarDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calendar-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCalendarDatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCalendarDatesExportIndexQueryKey(
  options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calendar-dates', '/calendar-dates/export/', keyArgs] as const
}

export function getCalendarDatesExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarDatesExportIndexQueryKey>
  >({
    queryKey: getCalendarDatesExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['calendar-dates'].export.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarDatesExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCalendarDatesExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCalendarDatesExportIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarDatesExportIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calendar-dates']['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCalendarDatesExportIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCandidateCandidateIdIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/', params, keyArgs] as const
}

export function getCandidateCandidateIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCandidateCandidateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdIndexQueryKey>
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
      ...getCandidateCandidateIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdCommitteesIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/committees/', params, keyArgs] as const
}

export function getCandidateCandidateIdCommitteesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['committees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdCommitteesIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdCommitteesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .committees.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdCommitteesIndexQueryKey>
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
      ...getCandidateCandidateIdCommitteesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdCommitteesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdCommitteesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdCommitteesHistoryIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['committees']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/committees/history/', params, keyArgs] as const
}

export function getCandidateCandidateIdCommitteesHistoryIndexQueryOptions<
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
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['committees']['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdCommitteesHistoryIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdCommitteesHistoryIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .committees.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdCommitteesHistoryIndexQueryKey>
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
      ...getCandidateCandidateIdCommitteesHistoryIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdCommitteesHistoryIndex<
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
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdCommitteesHistoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['committees']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdCommitteesHistoryIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'candidate',
    '/candidate/{candidate_id}/committees/history/{cycle}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCandidateCandidateIdCommitteesHistoryCycleIndexQueryOptions<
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
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.candidate>['committees']['history']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .committees.history(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey>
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
      ...getCandidateCandidateIdCommitteesHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdCommitteesHistoryCycleIndex<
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
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getCandidateCandidateIdCommitteesHistoryCycleIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdCommitteesHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdFilingsIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['filings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/filings/', params, keyArgs] as const
}

export function getCandidateCandidateIdFilingsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['filings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdFilingsIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdFilingsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .filings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdFilingsIndexQueryKey>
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
      ...getCandidateCandidateIdFilingsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdFilingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['filings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdFilingsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdHistoryIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/history/', params, keyArgs] as const
}

export function getCandidateCandidateIdHistoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdHistoryIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdHistoryIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdHistoryIndexQueryKey>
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
      ...getCandidateCandidateIdHistoryIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdHistoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdHistoryIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdHistoryCycleIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['history']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'candidate',
    '/candidate/{candidate_id}/history/{cycle}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCandidateCandidateIdHistoryCycleIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['history']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdHistoryCycleIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdHistoryCycleIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .history(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['history']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdHistoryCycleIndexQueryKey>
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
      ...getCandidateCandidateIdHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdHistoryCycleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  params2: Parameters<ReturnType<typeof client.candidate>['history']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdHistoryCycleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidateCandidateIdTotalsIndexQueryKey(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['totals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidate', '/candidate/{candidate_id}/totals/', params, keyArgs] as const
}

export function getCandidateCandidateIdTotalsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: Parameters<ReturnType<typeof client.candidate>['totals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidateCandidateIdTotalsIndexQueryKey>
  >({
    queryKey: getCandidateCandidateIdTotalsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .candidate(params)
        .totals.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdTotalsIndexQueryKey>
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
      ...getCandidateCandidateIdTotalsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidateCandidateIdTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.candidate>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidateCandidateIdTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.candidate>['totals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidateCandidateIdTotalsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCandidatesIndexQueryKey(options: Parameters<typeof client.candidates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/', keyArgs] as const
}

export function getCandidatesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.get>>['error'], null>,
>(options: Parameters<typeof client.candidates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCandidatesIndexQueryKey>
  >({
    queryKey: getCandidatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.candidates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCandidatesSearchIndexQueryKey(
  options: Parameters<typeof client.candidates.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/search/', keyArgs] as const
}

export function getCandidatesSearchIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.search.get>>['error'], null>,
>(options: Parameters<typeof client.candidates.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.candidates.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCandidatesSearchIndexQueryKey>
  >({
    queryKey: getCandidatesSearchIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.candidates.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCandidatesSearchIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCandidatesSearchIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCandidatesSearchIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCandidatesTotalsIndexQueryKey(
  options: Parameters<typeof client.candidates.totals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/totals/', keyArgs] as const
}

export function getCandidatesTotalsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.totals.get>>['error'], null>,
>(options: Parameters<typeof client.candidates.totals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.candidates.totals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCandidatesTotalsIndexQueryKey>
  >({
    queryKey: getCandidatesTotalsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.candidates.totals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCandidatesTotalsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCandidatesTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.totals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCandidatesTotalsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCandidatesTotalsAggregatesIndexQueryKey(
  options: Parameters<typeof client.candidates.totals.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['candidates', '/candidates/totals/aggregates/', keyArgs] as const
}

export function getCandidatesTotalsAggregatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.candidates.totals.aggregates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidatesTotalsAggregatesIndexQueryKey>
  >({
    queryKey: getCandidatesTotalsAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.candidates.totals.aggregates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsAggregatesIndexQueryKey>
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
      ...getCandidatesTotalsAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidatesTotalsAggregatesIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsAggregatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidatesTotalsAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getCandidatesTotalsByOfficeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.candidates.totals.by_office.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidatesTotalsByOfficeIndexQueryKey>
  >({
    queryKey: getCandidatesTotalsByOfficeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.candidates.totals.by_office.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsByOfficeIndexQueryKey>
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
      ...getCandidatesTotalsByOfficeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidatesTotalsByOfficeIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsByOfficeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.by_office.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidatesTotalsByOfficeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getCandidatesTotalsByOfficeByPartyIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.candidates.totals.by_office.by_party.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCandidatesTotalsByOfficeByPartyIndexQueryKey>
  >({
    queryKey: getCandidatesTotalsByOfficeByPartyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.candidates.totals.by_office.by_party.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsByOfficeByPartyIndexQueryKey>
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
      ...getCandidatesTotalsByOfficeByPartyIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCandidatesTotalsByOfficeByPartyIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsByOfficeByPartyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.by_office.by_party.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCandidatesTotalsByOfficeByPartyIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeCommitteeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdIndexQueryKey>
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
      ...getCommitteeCommitteeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdCandidatesIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['candidates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/candidates/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdCandidatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['candidates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdCandidatesIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdCandidatesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .candidates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdCandidatesIndexQueryKey>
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
      ...getCommitteeCommitteeIdCandidatesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdCandidatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['candidates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdCandidatesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['candidates']['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/candidates/history/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdCandidatesHistoryIndexQueryOptions<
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
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['candidates']['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .candidates.history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey>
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
      ...getCommitteeCommitteeIdCandidatesHistoryIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdCandidatesHistoryIndex<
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['candidates']['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdCandidatesHistoryIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{committee_id}/candidates/history/{cycle}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryOptions<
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
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.committee>['candidates']['history']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .candidates.history(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey>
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
      ...getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdCandidatesHistoryCycleIndex<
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
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdFilingsIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['filings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/filings/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdFilingsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['filings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdFilingsIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdFilingsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .filings.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdFilingsIndexQueryKey>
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
      ...getCommitteeCommitteeIdFilingsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdFilingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['filings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdFilingsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdHistoryIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/history/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdHistoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdHistoryIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdHistoryIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdHistoryIndexQueryKey>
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
      ...getCommitteeCommitteeIdHistoryIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdHistoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdHistoryIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdHistoryCycleIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['history']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.committee>['history']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{committee_id}/history/{cycle}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeCommitteeIdHistoryCycleIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['history']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.committee>['history']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdHistoryCycleIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdHistoryCycleIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .history(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['history']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdHistoryCycleIndexQueryKey>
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
      ...getCommitteeCommitteeIdHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdHistoryCycleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>['history']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdHistoryCycleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.committee>['history']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdHistoryCycleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdReportsIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/reports/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdReportsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdReportsIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdReportsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdReportsIndexQueryKey>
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
      ...getCommitteeCommitteeIdReportsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdReportsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdReportsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdReportsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCommitteeIdTotalsIndexQueryKey(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['totals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{committee_id}/totals/', params, keyArgs] as const
}

export function getCommitteeCommitteeIdTotalsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: Parameters<ReturnType<typeof client.committee>['totals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCommitteeIdTotalsIndexQueryKey>
  >({
    queryKey: getCommitteeCommitteeIdTotalsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .totals.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdTotalsIndexQueryKey>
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
      ...getCommitteeCommitteeIdTotalsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCommitteeIdTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCommitteeIdTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.committee>['totals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommitteeCommitteeIdTotalsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteesIndexQueryKey(options: Parameters<typeof client.committees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committees', '/committees/', keyArgs] as const
}

export function getCommitteesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(options: Parameters<typeof client.committees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteesIndexQueryKey>
  >({
    queryKey: getCommitteesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.committees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommunicationCostsIndexQueryKey(
  options: Parameters<typeof client.communication_costs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['communication_costs', '/communication_costs/', keyArgs] as const
}

export function getCommunicationCostsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.communication_costs.get>>['error'], null>,
>(options: Parameters<typeof client.communication_costs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.communication_costs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommunicationCostsIndexQueryKey>
  >({
    queryKey: getCommunicationCostsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.communication_costs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCommunicationCostsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommunicationCostsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.communication_costs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCommunicationCostsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommunicationCostsAggregatesIndexQueryKey(
  options: Parameters<typeof client.communication_costs.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['communication_costs', '/communication_costs/aggregates/', keyArgs] as const
}

export function getCommunicationCostsAggregatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.communication_costs.aggregates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommunicationCostsAggregatesIndexQueryKey>
  >({
    queryKey: getCommunicationCostsAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.communication_costs.aggregates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsAggregatesIndexQueryKey>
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
      ...getCommunicationCostsAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommunicationCostsAggregatesIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsAggregatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommunicationCostsAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getCommunicationCostsByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.communication_costs.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommunicationCostsByCandidateIndexQueryKey>
  >({
    queryKey: getCommunicationCostsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.communication_costs.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsByCandidateIndexQueryKey>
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
      ...getCommunicationCostsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommunicationCostsByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommunicationCostsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getCommunicationCostsTotalsByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.communication_costs.totals.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommunicationCostsTotalsByCandidateIndexQueryKey>
  >({
    queryKey: getCommunicationCostsTotalsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.communication_costs.totals.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsTotalsByCandidateIndexQueryKey>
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
      ...getCommunicationCostsTotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommunicationCostsTotalsByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationCostsTotalsByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.communication_costs.totals.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommunicationCostsTotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getEfileFilingsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.efile.filings.get>>['error'], null>,
>(options: Parameters<typeof client.efile.filings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEfileFilingsIndexQueryKey>
  >({
    queryKey: getEfileFilingsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.efile.filings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEfileFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.efile.filings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEfileFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.efile.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEfileFilingsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEfileFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.efile.filings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEfileFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.efile.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEfileFilingsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEfileReportsHouseSenateIndexQueryKey(
  options: Parameters<(typeof client.efile.reports)['house-senate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['efile', '/efile/reports/house-senate/', keyArgs] as const
}

export function getEfileReportsHouseSenateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.efile.reports)['house-senate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEfileReportsHouseSenateIndexQueryKey>
  >({
    queryKey: getEfileReportsHouseSenateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.efile.reports['house-senate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEfileReportsHouseSenateIndexQueryKey>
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
      ...getEfileReportsHouseSenateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEfileReportsHouseSenateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEfileReportsHouseSenateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.efile.reports)['house-senate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEfileReportsHouseSenateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getEfileReportsPacPartyIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.efile.reports)['pac-party']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEfileReportsPacPartyIndexQueryKey>
  >({
    queryKey: getEfileReportsPacPartyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.efile.reports['pac-party'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEfileReportsPacPartyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.efile.reports)['pac-party']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEfileReportsPacPartyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEfileReportsPacPartyIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEfileReportsPacPartyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.efile.reports)['pac-party']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEfileReportsPacPartyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEfileReportsPresidentialIndexQueryKey(
  options: Parameters<typeof client.efile.reports.presidential.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['efile', '/efile/reports/presidential/', keyArgs] as const
}

export function getEfileReportsPresidentialIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.efile.reports.presidential.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.efile.reports.presidential.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEfileReportsPresidentialIndexQueryKey>
  >({
    queryKey: getEfileReportsPresidentialIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.efile.reports.presidential.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEfileReportsPresidentialIndexQueryKey>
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
      ...getEfileReportsPresidentialIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEfileReportsPresidentialIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEfileReportsPresidentialIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.efile.reports.presidential.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEfileReportsPresidentialIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getElectionDatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['election-dates']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['election-dates']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['election-dates']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getElectionDatesIndexQueryKey>
  >({
    queryKey: getElectionDatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['election-dates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectionDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['election-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getElectionDatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseElectionDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['election-dates']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectionDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['election-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getElectionDatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getElectioneeringIndexQueryKey(
  options: Parameters<typeof client.electioneering.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['electioneering', '/electioneering/', keyArgs] as const
}

export function getElectioneeringIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.get>>['error'], null>,
>(options: Parameters<typeof client.electioneering.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getElectioneeringIndexQueryKey>
  >({
    queryKey: getElectioneeringIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.electioneering.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useElectioneeringIndex<
  TData = Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getElectioneeringIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseElectioneeringIndex<
  TData = Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getElectioneeringIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getElectioneeringAggregatesIndexQueryKey(
  options: Parameters<typeof client.electioneering.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['electioneering', '/electioneering/aggregates/', keyArgs] as const
}

export function getElectioneeringAggregatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.aggregates.get>>['error'], null>,
>(options: Parameters<typeof client.electioneering.aggregates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getElectioneeringAggregatesIndexQueryKey>
  >({
    queryKey: getElectioneeringAggregatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.electioneering.aggregates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringAggregatesIndexQueryKey>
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
      ...getElectioneeringAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseElectioneeringAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.aggregates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringAggregatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.aggregates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getElectioneeringAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getElectioneeringByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.electioneering.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getElectioneeringByCandidateIndexQueryKey>
  >({
    queryKey: getElectioneeringByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.electioneering.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringByCandidateIndexQueryKey>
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
      ...getElectioneeringByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseElectioneeringByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getElectioneeringByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getElectioneeringTotalsByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.electioneering.totals.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getElectioneeringTotalsByCandidateIndexQueryKey>
  >({
    queryKey: getElectioneeringTotalsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.electioneering.totals.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringTotalsByCandidateIndexQueryKey>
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
      ...getElectioneeringTotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseElectioneeringTotalsByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringTotalsByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.totals.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getElectioneeringTotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getElectionsIndexQueryKey(options: Parameters<typeof client.elections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['elections', '/elections/', keyArgs] as const
}

export function getElectionsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.get>>['error'], null>,
>(options: Parameters<typeof client.elections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getElectionsIndexQueryKey>
  >({
    queryKey: getElectionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.elections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useElectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getElectionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseElectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getElectionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getElectionsSearchIndexQueryKey(
  options: Parameters<typeof client.elections.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['elections', '/elections/search/', keyArgs] as const
}

export function getElectionsSearchIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.search.get>>['error'], null>,
>(options: Parameters<typeof client.elections.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getElectionsSearchIndexQueryKey>
  >({
    queryKey: getElectionsSearchIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.elections.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useElectionsSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getElectionsSearchIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseElectionsSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getElectionsSearchIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getElectionsSummaryIndexQueryKey(
  options: Parameters<typeof client.elections.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['elections', '/elections/summary/', keyArgs] as const
}

export function getElectionsSummaryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.elections.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.summary.get>>['error'], null>,
>(options: Parameters<typeof client.elections.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.elections.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getElectionsSummaryIndexQueryKey>
  >({
    queryKey: getElectionsSummaryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.elections.summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsSummaryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getElectionsSummaryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseElectionsSummaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.elections.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.summary.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsSummaryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getElectionsSummaryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilingsIndexQueryKey(options: Parameters<typeof client.filings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['filings', '/filings/', keyArgs] as const
}

export function getFilingsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filings.get>>['error'], null>,
>(options: Parameters<typeof client.filings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilingsIndexQueryKey>
  >({
    queryKey: getFilingsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.filings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFilingsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFilingsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLegalSearchIndexQueryKey(
  options: Parameters<typeof client.legal.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['legal', '/legal/search/', keyArgs] as const
}

export function getLegalSearchIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal.search.get>>['error'], null>,
>(options: Parameters<typeof client.legal.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLegalSearchIndexQueryKey>
  >({
    queryKey: getLegalSearchIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.legal.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLegalSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLegalSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLegalSearchIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLegalSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLegalSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLegalSearchIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesAuditCandidatesIndexQueryKey(
  options: Parameters<typeof client.names.audit_candidates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/audit_candidates/', keyArgs] as const
}

export function getNamesAuditCandidatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_candidates.get>>['error'], null>,
>(options: Parameters<typeof client.names.audit_candidates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.audit_candidates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesAuditCandidatesIndexQueryKey>
  >({
    queryKey: getNamesAuditCandidatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.audit_candidates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesAuditCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.audit_candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesAuditCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesAuditCandidatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesAuditCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.audit_candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesAuditCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesAuditCommitteesIndexQueryKey(
  options: Parameters<typeof client.names.audit_committees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/audit_committees/', keyArgs] as const
}

export function getNamesAuditCommitteesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_committees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_committees.get>>['error'], null>,
>(options: Parameters<typeof client.names.audit_committees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.audit_committees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesAuditCommitteesIndexQueryKey>
  >({
    queryKey: getNamesAuditCommitteesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.audit_committees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.audit_committees.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesAuditCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.audit_committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesAuditCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesAuditCommitteesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_committees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.names.audit_committees.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamesAuditCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.audit_committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesAuditCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesCandidatesIndexQueryKey(
  options: Parameters<typeof client.names.candidates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/candidates/', keyArgs] as const
}

export function getNamesCandidatesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.candidates.get>>['error'], null>,
>(options: Parameters<typeof client.names.candidates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesCandidatesIndexQueryKey>
  >({
    queryKey: getNamesCandidatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.candidates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.candidates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.candidates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNamesCommitteesIndexQueryKey(
  options: Parameters<typeof client.names.committees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['names', '/names/committees/', keyArgs] as const
}

export function getNamesCommitteesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.committees.get>>['error'], null>,
>(options: Parameters<typeof client.names.committees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesCommitteesIndexQueryKey>
  >({
    queryKey: getNamesCommitteesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.committees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamesCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNamesCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamesCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.committees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNamesCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOperationsLogIndexQueryKey(
  options: Parameters<(typeof client)['operations-log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operations-log', '/operations-log/', keyArgs] as const
}

export function getOperationsLogIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operations-log']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['operations-log']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['operations-log']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsLogIndexQueryKey>
  >({
    queryKey: getOperationsLogIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['operations-log'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['operations-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOperationsLogIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperationsLogIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operations-log']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsLogIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['operations-log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOperationsLogIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPresidentialContributionsByCandidateIndexQueryKey(
  options: Parameters<typeof client.presidential.contributions.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presidential', '/presidential/contributions/by_candidate/', keyArgs] as const
}

export function getPresidentialContributionsByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.presidential.contributions.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPresidentialContributionsByCandidateIndexQueryKey>
  >({
    queryKey: getPresidentialContributionsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presidential.contributions.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialContributionsByCandidateIndexQueryKey>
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
      ...getPresidentialContributionsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePresidentialContributionsByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialContributionsByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.contributions.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPresidentialContributionsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPresidentialContributionsBySizeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.presidential.contributions.by_size.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPresidentialContributionsBySizeIndexQueryKey>
  >({
    queryKey: getPresidentialContributionsBySizeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presidential.contributions.by_size.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialContributionsBySizeIndexQueryKey>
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
      ...getPresidentialContributionsBySizeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePresidentialContributionsBySizeIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialContributionsBySizeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.contributions.by_size.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPresidentialContributionsBySizeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPresidentialContributionsByStateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.presidential.contributions.by_state.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPresidentialContributionsByStateIndexQueryKey>
  >({
    queryKey: getPresidentialContributionsByStateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presidential.contributions.by_state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialContributionsByStateIndexQueryKey>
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
      ...getPresidentialContributionsByStateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePresidentialContributionsByStateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialContributionsByStateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.contributions.by_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPresidentialContributionsByStateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPresidentialCoverageEndDateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.presidential.coverage_end_date.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPresidentialCoverageEndDateIndexQueryKey>
  >({
    queryKey: getPresidentialCoverageEndDateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presidential.coverage_end_date.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialCoverageEndDateIndexQueryKey>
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
      ...getPresidentialCoverageEndDateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePresidentialCoverageEndDateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialCoverageEndDateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.coverage_end_date.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPresidentialCoverageEndDateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getPresidentialFinancialSummaryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.financial_summary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.presidential.financial_summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPresidentialFinancialSummaryIndexQueryKey>
  >({
    queryKey: getPresidentialFinancialSummaryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presidential.financial_summary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialFinancialSummaryIndexQueryKey>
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
      ...getPresidentialFinancialSummaryIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePresidentialFinancialSummaryIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresidentialFinancialSummaryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.presidential.financial_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPresidentialFinancialSummaryIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getRadAnalystIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['rad-analyst']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRadAnalystIndexQueryKey>
  >({
    queryKey: getRadAnalystIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rad-analyst'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRadAnalystIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rad-analyst']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRadAnalystIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRadAnalystIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRadAnalystIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rad-analyst']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRadAnalystIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportingDatesIndexQueryKey(
  options: Parameters<(typeof client)['reporting-dates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reporting-dates', '/reporting-dates/', keyArgs] as const
}

export function getReportingDatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['reporting-dates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportingDatesIndexQueryKey>
  >({
    queryKey: getReportingDatesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reporting-dates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reporting-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReportingDatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportingDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportingDatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reporting-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReportingDatesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReportsEntityTypeIndexQueryKey(
  params: Parameters<typeof client.reports>[0],
  options: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/{entity_type}/', params, keyArgs] as const
}

export function getReportsEntityTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsEntityTypeIndexQueryKey>
  >({
    queryKey: getReportsEntityTypeIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsEntityTypeIndexQueryKey>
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
      ...getReportsEntityTypeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsEntityTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getReportsEntityTypeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_a.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.schedule_a.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.schedule_a.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesScheduleAIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_a.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesScheduleAIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesScheduleAByEmployerIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_a.by_employer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/by_employer/', keyArgs] as const
}

export function getSchedulesScheduleAByEmployerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_employer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByEmployerIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByEmployerIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_employer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByEmployerIndexQueryKey>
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
      ...getSchedulesScheduleAByEmployerIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByEmployerIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByEmployerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_employer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByEmployerIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAByOccupationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_occupation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByOccupationIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByOccupationIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_occupation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByOccupationIndexQueryKey>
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
      ...getSchedulesScheduleAByOccupationIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByOccupationIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByOccupationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_occupation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByOccupationIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleABySizeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_size.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleABySizeIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleABySizeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_size.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleABySizeIndexQueryKey>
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
      ...getSchedulesScheduleABySizeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleABySizeIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleABySizeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_size.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleABySizeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleABySizeByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_size.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleABySizeByCandidateIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleABySizeByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_size.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleABySizeByCandidateIndexQueryKey>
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
      ...getSchedulesScheduleABySizeByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleABySizeByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleABySizeByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_size.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleABySizeByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAByStateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_state.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByStateIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByStateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateIndexQueryKey>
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
      ...getSchedulesScheduleAByStateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByStateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByStateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAByStateByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByStateByCandidateIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByStateByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_state.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateByCandidateIndexQueryKey>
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
      ...getSchedulesScheduleAByStateByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByStateByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByStateByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAByStateByCandidateTotalsIndexQueryOptions<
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
>(options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_state.by_candidate.totals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey>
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
      ...getSchedulesScheduleAByStateByCandidateTotalsIndexQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByStateByCandidateTotalsIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateByCandidateTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.by_candidate.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByStateByCandidateTotalsIndexQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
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

export function getSchedulesScheduleAByStateTotalsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_state.totals.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByStateTotalsIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByStateTotalsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_state.totals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateTotalsIndexQueryKey>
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
      ...getSchedulesScheduleAByStateTotalsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByStateTotalsIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByStateTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_state.totals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByStateTotalsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAByZipIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.by_zip.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAByZipIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAByZipIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.by_zip.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByZipIndexQueryKey>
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
      ...getSchedulesScheduleAByZipIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAByZipIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAByZipIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.by_zip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAByZipIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleAEfileIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_a.efile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleAEfileIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleAEfileIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_a.efile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAEfileIndexQueryKey>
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
      ...getSchedulesScheduleAEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleAEfileIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleAEfileIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_a.efile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleAEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSchedulesScheduleASubIdIndexQueryKey(
  params: Parameters<typeof client.schedules.schedule_a>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_a>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_a/{sub_id}/', params, keyArgs] as const
}

export function getSchedulesScheduleASubIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_a>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_a>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleASubIdIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleASubIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules
        .schedule_a(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schedules.schedule_a>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleASubIdIndexQueryKey>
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
      ...getSchedulesScheduleASubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleASubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_a>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleASubIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_a>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleASubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleBIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_b.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.schedule_b.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.schedule_b.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleBIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleBIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesScheduleBIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleBIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesScheduleBIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesScheduleBByPurposeIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_b.by_purpose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/by_purpose/', keyArgs] as const
}

export function getSchedulesScheduleBByPurposeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_b.by_purpose.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleBByPurposeIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleBByPurposeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_b.by_purpose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBByPurposeIndexQueryKey>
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
      ...getSchedulesScheduleBByPurposeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleBByPurposeIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBByPurposeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.by_purpose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleBByPurposeIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleBByRecipientIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_b.by_recipient.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleBByRecipientIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleBByRecipientIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_b.by_recipient.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBByRecipientIndexQueryKey>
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
      ...getSchedulesScheduleBByRecipientIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleBByRecipientIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBByRecipientIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.by_recipient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleBByRecipientIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleBByRecipientIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_b.by_recipient_id.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleBByRecipientIdIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleBByRecipientIdIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_b.by_recipient_id.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBByRecipientIdIndexQueryKey>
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
      ...getSchedulesScheduleBByRecipientIdIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleBByRecipientIdIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBByRecipientIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.by_recipient_id.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleBByRecipientIdIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleBEfileIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_b.efile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleBEfileIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleBEfileIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_b.efile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBEfileIndexQueryKey>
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
      ...getSchedulesScheduleBEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleBEfileIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBEfileIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_b.efile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleBEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSchedulesScheduleBSubIdIndexQueryKey(
  params: Parameters<typeof client.schedules.schedule_b>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_b>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_b/{sub_id}/', params, keyArgs] as const
}

export function getSchedulesScheduleBSubIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_b>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_b>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleBSubIdIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleBSubIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules
        .schedule_b(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schedules.schedule_b>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBSubIdIndexQueryKey>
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
      ...getSchedulesScheduleBSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleBSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_b>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleBSubIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_b>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleBSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleCIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_c.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.schedule_c.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.schedule_c.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleCIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleCIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_c.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleCIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_c.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesScheduleCIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleCIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_c.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleCIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_c.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesScheduleCIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesScheduleCSubIdIndexQueryKey(
  params: Parameters<typeof client.schedules.schedule_c>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_c>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_c/{sub_id}/', params, keyArgs] as const
}

export function getSchedulesScheduleCSubIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_c>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_c>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleCSubIdIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleCSubIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules
        .schedule_c(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schedules.schedule_c>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleCSubIdIndexQueryKey>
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
      ...getSchedulesScheduleCSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleCSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_c>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleCSubIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_c>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleCSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleDIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_d.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.schedule_d.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.schedule_d.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleDIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleDIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_d.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleDIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_d.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesScheduleDIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleDIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_d.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleDIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_d.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesScheduleDIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesScheduleDSubIdIndexQueryKey(
  params: Parameters<typeof client.schedules.schedule_d>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_d>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_d/{sub_id}/', params, keyArgs] as const
}

export function getSchedulesScheduleDSubIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_d>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_d>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleDSubIdIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleDSubIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules
        .schedule_d(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schedules.schedule_d>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleDSubIdIndexQueryKey>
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
      ...getSchedulesScheduleDSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleDSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_d>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleDSubIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_d>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleDSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleEIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_e.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.schedule_e.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.schedule_e.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleEIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleEIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_e.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleEIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesScheduleEIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleEIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_e.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleEIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesScheduleEIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesScheduleEByCandidateIndexQueryKey(
  options: Parameters<typeof client.schedules.schedule_e.by_candidate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_e/by_candidate/', keyArgs] as const
}

export function getSchedulesScheduleEByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_e.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleEByCandidateIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleEByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_e.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleEByCandidateIndexQueryKey>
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
      ...getSchedulesScheduleEByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleEByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleEByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleEByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleEEfileIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_e.efile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleEEfileIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleEEfileIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_e.efile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleEEfileIndexQueryKey>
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
      ...getSchedulesScheduleEEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleEEfileIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleEEfileIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.efile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleEEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleETotalsByCandidateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.schedules.schedule_e.totals.by_candidate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleETotalsByCandidateIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleETotalsByCandidateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_e.totals.by_candidate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleETotalsByCandidateIndexQueryKey>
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
      ...getSchedulesScheduleETotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleETotalsByCandidateIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleETotalsByCandidateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_e.totals.by_candidate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleETotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSchedulesScheduleFIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_f.get>>['error'], null>,
>(options: Parameters<typeof client.schedules.schedule_f.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedules.schedule_f.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleFIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleFIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules.schedule_f.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleFIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_f.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSchedulesScheduleFIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleFIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_f.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleFIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedules.schedule_f.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSchedulesScheduleFIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchedulesScheduleFSubIdIndexQueryKey(
  params: Parameters<typeof client.schedules.schedule_f>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_f>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedules', '/schedules/schedule_f/{sub_id}/', params, keyArgs] as const
}

export function getSchedulesScheduleFSubIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_f>[0],
  options: Parameters<ReturnType<typeof client.schedules.schedule_f>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchedulesScheduleFSubIdIndexQueryKey>
  >({
    queryKey: getSchedulesScheduleFSubIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedules
        .schedule_f(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schedules.schedule_f>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleFSubIdIndexQueryKey>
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
      ...getSchedulesScheduleFSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchedulesScheduleFSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedules.schedule_f>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchedulesScheduleFSubIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.schedules.schedule_f>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSchedulesScheduleFSubIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getStateElectionOfficeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['state-election-office']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['state-election-office']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStateElectionOfficeIndexQueryKey>
  >({
    queryKey: getStateElectionOfficeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['state-election-office'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStateElectionOfficeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['state-election-office']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStateElectionOfficeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStateElectionOfficeIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStateElectionOfficeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['state-election-office']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStateElectionOfficeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTotalsByEntityIndexQueryKey(
  options: Parameters<typeof client.totals.by_entity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['totals', '/totals/by_entity/', keyArgs] as const
}

export function getTotalsByEntityIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.by_entity.get>>['error'], null>,
>(options: Parameters<typeof client.totals.by_entity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTotalsByEntityIndexQueryKey>
  >({
    queryKey: getTotalsByEntityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.totals.by_entity.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTotalsByEntityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.by_entity.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsByEntityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.totals.by_entity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTotalsByEntityIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTotalsByEntityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.by_entity.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsByEntityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.totals.by_entity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTotalsByEntityIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTotalsEntityTypeIndexQueryKey(
  params: Parameters<typeof client.totals>[0],
  options: Parameters<ReturnType<typeof client.totals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['totals', '/totals/{entity_type}/', params, keyArgs] as const
}

export function getTotalsEntityTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.totals>[0],
  options: Parameters<ReturnType<typeof client.totals>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTotalsEntityTypeIndexQueryKey>
  >({
    queryKey: getTotalsEntityTypeIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .totals(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTotalsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.totals>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsEntityTypeIndexQueryKey>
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
      ...getTotalsEntityTypeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTotalsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.totals>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsEntityTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.totals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTotalsEntityTypeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
