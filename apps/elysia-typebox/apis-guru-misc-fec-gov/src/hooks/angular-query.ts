import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectAuditCaseIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-case']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-case']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['audit-case']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuditCaseIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['audit-case']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuditCaseIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAuditCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['audit-category']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuditCategoryIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAuditPrimaryCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['audit-primary-category']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuditPrimaryCategoryIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCalendarDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calendar-dates']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCalendarDatesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCalendarDatesExportIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calendar-dates']['export']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCalendarDatesExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCandidateCandidateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.candidate>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.candidate>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdCommitteesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['committees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.candidate>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdCommitteesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdCommitteesHistoryIndex<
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
  params: () => Parameters<typeof client.candidate>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdCommitteesHistoryIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdCommitteesHistoryCycleIndex<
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
  params: () => Parameters<typeof client.candidate>[0],
  params2: () => Parameters<ReturnType<typeof client.candidate>['committees']['history']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdCommitteesHistoryCycleIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdFilingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['filings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.candidate>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdFilingsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.candidate>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdHistoryIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdHistoryCycleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.candidate>['history']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.candidate>[0],
  params2: () => Parameters<ReturnType<typeof client.candidate>['history']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdHistoryCycleIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectCandidateCandidateIdTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.candidate>['totals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.candidate>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidateCandidateIdTotalsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCandidatesSearchIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCandidatesSearchIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCandidatesTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.candidates.totals.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.candidates.totals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCandidatesTotalsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.candidates.totals.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCandidatesTotalsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCandidatesTotalsAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.aggregates.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidatesTotalsAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectCandidatesTotalsByOfficeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidatesTotalsByOfficeIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectCandidatesTotalsByOfficeByPartyIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.candidates.totals.by_office.by_party.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCandidatesTotalsByOfficeByPartyIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdCandidatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['candidates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdCandidatesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdCandidatesHistoryIndex<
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
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdCandidatesHistoryIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdCandidatesHistoryCycleIndex<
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
  params: () => Parameters<typeof client.committee>[0],
  params2: () => Parameters<ReturnType<typeof client.committee>['candidates']['history']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdCandidatesHistoryCycleIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdFilingsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['filings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdFilingsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdHistoryIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdHistoryCycleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>['history']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.committee>[0],
  params2: () => Parameters<ReturnType<typeof client.committee>['history']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdHistoryCycleIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdReportsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['reports']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdReportsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCommitteeCommitteeIdTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.committee>['totals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.committee>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommitteeCommitteeIdTotalsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.committees.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCommunicationCostsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.communication_costs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCommunicationCostsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCommunicationCostsAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.aggregates.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommunicationCostsAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectCommunicationCostsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommunicationCostsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectCommunicationCostsTotalsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.communication_costs.totals.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCommunicationCostsTotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectEfileFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.efile.filings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.efile.filings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEfileFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.efile.filings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEfileFilingsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectEfileReportsHouseSenateIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.efile.reports)['house-senate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEfileReportsHouseSenateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectEfileReportsPacPartyIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.efile.reports)['pac-party']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEfileReportsPacPartyIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectEfileReportsPresidentialIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.efile.reports.presidential.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.efile.reports.presidential.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEfileReportsPresidentialIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectElectionDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['election-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['election-dates']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getElectionDatesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectElectioneeringIndex<
  TData = Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.electioneering.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectioneeringIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.electioneering.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getElectioneeringIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectElectioneeringAggregatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.aggregates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.electioneering.aggregates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getElectioneeringAggregatesIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectElectioneeringByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.electioneering.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getElectioneeringByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectElectioneeringTotalsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.electioneering.totals.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getElectioneeringTotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectElectionsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getElectionsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectElectionsSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getElectionsSearchIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectElectionsSummaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.elections.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.elections.summary.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.elections.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getElectionsSummaryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.elections.summary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getElectionsSummaryIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectFilingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.filings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.filings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.filings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFilingsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectLegalSearchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.legal.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.legal.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLegalSearchIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.legal.search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLegalSearchIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectNamesAuditCandidatesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_candidates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_candidates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesAuditCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectNamesAuditCommitteesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.names.audit_committees.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.audit_committees.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesAuditCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectNamesCandidatesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.candidates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.candidates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesCandidatesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.candidates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesCandidatesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectNamesCommitteesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.committees.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesCommitteesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.names.committees.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNamesCommitteesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectOperationsLogIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operations-log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operations-log']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOperationsLogIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPresidentialContributionsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPresidentialContributionsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPresidentialContributionsBySizeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_size.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPresidentialContributionsBySizeIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPresidentialContributionsByStateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.contributions.by_state.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPresidentialContributionsByStateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPresidentialCoverageEndDateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.coverage_end_date.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPresidentialCoverageEndDateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPresidentialFinancialSummaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.presidential.financial_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.presidential.financial_summary.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPresidentialFinancialSummaryIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectRadAnalystIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rad-analyst']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRadAnalystIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectReportingDatesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reporting-dates']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportingDatesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectReportsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.reports>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReportsEntityTypeIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_a.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchedulesScheduleAIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchedulesScheduleAByEmployerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_employer.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByEmployerIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAByOccupationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_occupation.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByOccupationIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleABySizeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleABySizeIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleABySizeByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_size.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleABySizeByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAByStateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByStateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAByStateByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByStateByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAByStateByCandidateTotalsIndex<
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
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByStateByCandidateTotalsIndexQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAByStateTotalsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_state.totals.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByStateTotalsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAByZipIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.by_zip.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAByZipIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleAEfileIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_a.efile.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleAEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleASubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_a>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schedules.schedule_a>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleASubIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleBIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_b.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchedulesScheduleBIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchedulesScheduleBByPurposeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_purpose.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleBByPurposeIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleBByRecipientIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleBByRecipientIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleBByRecipientIdIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.by_recipient_id.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleBByRecipientIdIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleBEfileIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_b.efile.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleBEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleBSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_b>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schedules.schedule_b>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleBSubIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleCIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_c.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_c.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchedulesScheduleCIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchedulesScheduleCSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_c>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schedules.schedule_c>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleCSubIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleDIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_d.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_d.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchedulesScheduleDIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchedulesScheduleDSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_d>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schedules.schedule_d>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleDSubIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleEIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_e.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchedulesScheduleEIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchedulesScheduleEByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleEByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleEEfileIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.efile.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleEEfileIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleETotalsByCandidateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.schedules.schedule_e.totals.by_candidate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleETotalsByCandidateIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectSchedulesScheduleFIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedules.schedule_f.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedules.schedule_f.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchedulesScheduleFIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchedulesScheduleFSubIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedules.schedule_f>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schedules.schedule_f>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSchedulesScheduleFSubIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectStateElectionOfficeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['state-election-office']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['state-election-office']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStateElectionOfficeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectTotalsByEntityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.totals.by_entity.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.totals.by_entity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTotalsByEntityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.totals.by_entity.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTotalsByEntityIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectTotalsEntityTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.totals>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.totals>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTotalsEntityTypeIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
