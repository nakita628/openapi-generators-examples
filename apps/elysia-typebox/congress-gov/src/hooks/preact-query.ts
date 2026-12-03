import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAmendmentKey() {
  return ['amendment'] as const
}

export function getBillKey() {
  return ['bill'] as const
}

export function getBoundCongressionalRecordKey() {
  return ['bound-congressional-record'] as const
}

export function getCommitteeKey() {
  return ['committee'] as const
}

export function getCommitteeMeetingKey() {
  return ['committee-meeting'] as const
}

export function getCommitteePrintKey() {
  return ['committee-print'] as const
}

export function getCommitteeReportKey() {
  return ['committee-report'] as const
}

export function getCongressKey() {
  return ['congress'] as const
}

export function getCongressionalRecordKey() {
  return ['congressional-record'] as const
}

export function getCrsreportKey() {
  return ['crsreport'] as const
}

export function getDailyCongressionalRecordKey() {
  return ['daily-congressional-record'] as const
}

export function getHearingKey() {
  return ['hearing'] as const
}

export function getHouseCommunicationKey() {
  return ['house-communication'] as const
}

export function getHouseRequirementKey() {
  return ['house-requirement'] as const
}

export function getHouseVoteKey() {
  return ['house-vote'] as const
}

export function getLawKey() {
  return ['law'] as const
}

export function getMemberKey() {
  return ['member'] as const
}

export function getNominationKey() {
  return ['nomination'] as const
}

export function getSenateCommunicationKey() {
  return ['senate-communication'] as const
}

export function getSummariesKey() {
  return ['summaries'] as const
}

export function getTreatyKey() {
  return ['treaty'] as const
}

export function getBillQueryKey(options?: Parameters<typeof client.bill.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bill', '/bill', keyArgs] as const
}

export function getBillQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bill.get>>['error'], null>,
>(options?: Parameters<typeof client.bill.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillQueryKey>
  >({
    queryKey: getBillQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bill.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBill<
  TData = Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bill.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bill.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBill<
  TData = Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bill.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bill.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillCongressQueryKey(
  params: Parameters<typeof client.bill>[0],
  options?: Parameters<ReturnType<typeof client.bill>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bill', '/bill/{congress}', params, keyArgs] as const
}

export function getBillCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bill>[0],
  options?: Parameters<ReturnType<typeof client.bill>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressQueryKey>
  >({
    queryKey: getBillCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bill>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bill>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bill>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bill>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillCongressBillTypeQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bill>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bill', '/bill/{congress}/{billType}', params, params2, keyArgs] as const
}

export function getBillCongressBillTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bill>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeQueryKey>
  >({
    queryKey: getBillCongressBillTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bill>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bill>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberActionsQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/actions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberActionsQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberActionsQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberAmendmentsQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/amendments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberAmendmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberAmendmentsQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberAmendmentsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .amendments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberAmendmentsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberAmendmentsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberCommitteesQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/committees',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberCommitteesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberCommitteesQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberCommitteesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberCommittees<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberCommitteesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberCommittees<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberCommitteesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberCosponsorsQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/cosponsors',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberCosponsorsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberCosponsorsQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberCosponsorsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .cosponsors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberCosponsors<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberCosponsorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberCosponsorsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberCosponsors<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberCosponsorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberCosponsorsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberRelatedbillsQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/relatedbills',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberRelatedbillsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberRelatedbillsQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberRelatedbillsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .relatedbills.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberRelatedbills<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberRelatedbillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberRelatedbillsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberRelatedbills<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberRelatedbillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberRelatedbillsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberSubjectsQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/subjects',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberSubjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberSubjectsQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberSubjectsQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberSubjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberSubjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberSubjectsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberSubjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberSubjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberSubjectsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberSummariesQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/summaries',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberSummariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberSummariesQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberSummariesQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .summaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberSummaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberSummariesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberSummaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberSummariesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberTextQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/text',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberTextQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberTextQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberText<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberText<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberTitlesQueryKey(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/titles',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberTitlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillCongressBillTypeBillNumberTitlesQueryKey>
  >({
    queryKey: getBillCongressBillTypeBillNumberTitlesQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bill(params)(params2)(params3)
        .titles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillCongressBillTypeBillNumberTitles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberTitlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillCongressBillTypeBillNumberTitlesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillCongressBillTypeBillNumberTitles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bill>[0],
  params2: Parameters<ReturnType<typeof client.bill>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bill>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillCongressBillTypeBillNumberTitlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillCongressBillTypeBillNumberTitlesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLawCongressQueryKey(
  params: Parameters<typeof client.law>[0],
  options?: Parameters<ReturnType<typeof client.law>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law', '/law/{congress}', params, keyArgs] as const
}

export function getLawCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.law>[0],
  options?: Parameters<ReturnType<typeof client.law>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLawCongressQueryKey>
  >({
    queryKey: getLawCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .law(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLawCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.law>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLawCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLawCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLawCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.law>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLawCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLawCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLawCongressLawTypeQueryKey(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.law>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law', '/law/{congress}/{lawType}', params, params2, keyArgs] as const
}

export function getLawCongressLawTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.law>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLawCongressLawTypeQueryKey>
  >({
    queryKey: getLawCongressLawTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .law(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLawCongressLawType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLawCongressLawTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.law>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLawCongressLawTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLawCongressLawType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLawCongressLawTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.law>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLawCongressLawTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLawCongressLawTypeLawNumberQueryKey(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.law>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'law',
    '/law/{congress}/{lawType}/{lawNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getLawCongressLawTypeLawNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.law>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLawCongressLawTypeLawNumberQueryKey>
  >({
    queryKey: getLawCongressLawTypeLawNumberQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .law(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLawCongressLawTypeLawNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.law>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLawCongressLawTypeLawNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLawCongressLawTypeLawNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLawCongressLawTypeLawNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law>[0],
  params2: Parameters<ReturnType<typeof client.law>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.law>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLawCongressLawTypeLawNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLawCongressLawTypeLawNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAmendmentQueryKey(options?: Parameters<typeof client.amendment.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amendment', '/amendment', keyArgs] as const
}

export function getAmendmentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.amendment.get>>['error'], null>,
>(options?: Parameters<typeof client.amendment.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentQueryKey>
  >({
    queryKey: getAmendmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.amendment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAmendment<
  TData = Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.amendment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.amendment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAmendmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAmendment<
  TData = Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.amendment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.amendment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAmendmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAmendmentCongressQueryKey(
  params: Parameters<typeof client.amendment>[0],
  options?: Parameters<ReturnType<typeof client.amendment>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amendment', '/amendment/{congress}', params, keyArgs] as const
}

export function getAmendmentCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.amendment>[0],
  options?: Parameters<ReturnType<typeof client.amendment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressQueryKey>
  >({
    queryKey: getAmendmentCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.amendment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.amendment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAmendmentCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAmendmentCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.amendment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.amendment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAmendmentCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeQueryKey(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.amendment>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amendment', '/amendment/{congress}/{amendmentType}', params, params2, keyArgs] as const
}

export function getAmendmentCongressAmendmentTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.amendment>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressAmendmentTypeQueryKey>
  >({
    queryKey: getAmendmentCongressAmendmentTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongressAmendmentType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.amendment>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAmendmentCongressAmendmentTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAmendmentCongressAmendmentType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.amendment>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAmendmentCongressAmendmentTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey>
  >({
    queryKey: getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongressAmendmentTypeAmendmentNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAmendmentCongressAmendmentTypeAmendmentNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/actions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey>
  >({
    queryKey: getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)(params2)(params3)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongressAmendmentTypeAmendmentNumberActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAmendmentCongressAmendmentTypeAmendmentNumberActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/cosponsors',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey>
  >({
    queryKey: getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)(params2)(params3)
        .cosponsors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongressAmendmentTypeAmendmentNumberCosponsors<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAmendmentCongressAmendmentTypeAmendmentNumberCosponsors<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/amendments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey>
  >({
    queryKey: getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)(params2)(params3)
        .amendments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongressAmendmentTypeAmendmentNumberAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAmendmentCongressAmendmentTypeAmendmentNumberAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/text',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey>
  >({
    queryKey: getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .amendment(params)(params2)(params3)
        .text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAmendmentCongressAmendmentTypeAmendmentNumberText<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAmendmentCongressAmendmentTypeAmendmentNumberText<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.amendment>[0],
  params2: Parameters<ReturnType<typeof client.amendment>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSummariesQueryKey(options?: Parameters<typeof client.summaries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries', keyArgs] as const
}

export function getSummariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.get>>['error'], null>,
>(options?: Parameters<typeof client.summaries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSummariesQueryKey>
  >({
    queryKey: getSummariesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.summaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSummaries<
  TData = Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSummariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSummaries<
  TData = Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSummariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSummariesCongressQueryKey(
  params: Parameters<typeof client.summaries>[0],
  options?: Parameters<ReturnType<typeof client.summaries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries/{congress}', params, keyArgs] as const
}

export function getSummariesCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.summaries>[0],
  options?: Parameters<ReturnType<typeof client.summaries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSummariesCongressQueryKey>
  >({
    queryKey: getSummariesCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .summaries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSummariesCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.summaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSummariesCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.summaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSummariesCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSummariesCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.summaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSummariesCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.summaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSummariesCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSummariesCongressBillTypeQueryKey(
  params: Parameters<typeof client.summaries>[0],
  params2: Parameters<ReturnType<typeof client.summaries>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.summaries>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries/{congress}/{billType}', params, params2, keyArgs] as const
}

export function getSummariesCongressBillTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.summaries>[0],
  params2: Parameters<ReturnType<typeof client.summaries>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.summaries>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSummariesCongressBillTypeQueryKey>
  >({
    queryKey: getSummariesCongressBillTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .summaries(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSummariesCongressBillType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.summaries>[0],
  params2: Parameters<ReturnType<typeof client.summaries>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSummariesCongressBillTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.summaries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSummariesCongressBillTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSummariesCongressBillType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.summaries>[0],
  params2: Parameters<ReturnType<typeof client.summaries>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSummariesCongressBillTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.summaries>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSummariesCongressBillTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCongressQueryKey(options?: Parameters<typeof client.congress.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congress', '/congress', keyArgs] as const
}

export function getCongressQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.get>>['error'], null>,
>(options?: Parameters<typeof client.congress.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCongressQueryKey>
  >({
    queryKey: getCongressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.congress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCongress<
  TData = Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.congress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCongressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCongress<
  TData = Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.congress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCongressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCongressCongressQueryKey(
  params: Parameters<typeof client.congress>[0],
  options?: Parameters<ReturnType<typeof client.congress>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congress', '/congress/{congress}', params, keyArgs] as const
}

export function getCongressCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.congress>[0],
  options?: Parameters<ReturnType<typeof client.congress>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCongressCongressQueryKey>
  >({
    queryKey: getCongressCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .congress(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCongressCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.congress>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCongressCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.congress>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCongressCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCongressCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.congress>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCongressCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.congress>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCongressCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCongressCurrentQueryKey(
  options?: Parameters<typeof client.congress.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congress', '/congress/current', keyArgs] as const
}

export function getCongressCurrentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.current.get>>['error'], null>,
>(options?: Parameters<typeof client.congress.current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCongressCurrentQueryKey>
  >({
    queryKey: getCongressCurrentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.congress.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCongressCurrent<
  TData = Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCongressCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.congress.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCongressCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCongressCurrent<
  TData = Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCongressCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.congress.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCongressCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMemberQueryKey(options?: Parameters<typeof client.member.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member', keyArgs] as const
}

export function getMemberQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.member.get>>['error'], null>,
>(options?: Parameters<typeof client.member.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMemberQueryKey>
  >({
    queryKey: getMemberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.member.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMember<
  TData = Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.member.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.member.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMemberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMember<
  TData = Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.member.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.member.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMemberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMemberBioguideIdQueryKey(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{bioguideId}', params, keyArgs] as const
}

export function getMemberBioguideIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMemberBioguideIdQueryKey>
  >({
    queryKey: getMemberBioguideIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .member(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberBioguideId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberBioguideIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMemberBioguideIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMemberBioguideId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberBioguideIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMemberBioguideIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMemberBioguideIdSponsoredLegislationQueryKey(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['sponsored-legislation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{bioguideId}/sponsored-legislation', params, keyArgs] as const
}

export function getMemberBioguideIdSponsoredLegislationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['sponsored-legislation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberBioguideIdSponsoredLegislationQueryKey>
  >({
    queryKey: getMemberBioguideIdSponsoredLegislationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .member(params)
        ['sponsored-legislation'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberBioguideIdSponsoredLegislation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberBioguideIdSponsoredLegislationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['sponsored-legislation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMemberBioguideIdSponsoredLegislationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMemberBioguideIdSponsoredLegislation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberBioguideIdSponsoredLegislationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['sponsored-legislation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMemberBioguideIdSponsoredLegislationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMemberBioguideIdCosponsoredLegislationQueryKey(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['cosponsored-legislation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{bioguideId}/cosponsored-legislation', params, keyArgs] as const
}

export function getMemberBioguideIdCosponsoredLegislationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['cosponsored-legislation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberBioguideIdCosponsoredLegislationQueryKey>
  >({
    queryKey: getMemberBioguideIdCosponsoredLegislationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .member(params)
        ['cosponsored-legislation'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberBioguideIdCosponsoredLegislation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberBioguideIdCosponsoredLegislationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['cosponsored-legislation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMemberBioguideIdCosponsoredLegislationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMemberBioguideIdCosponsoredLegislation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberBioguideIdCosponsoredLegislationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['cosponsored-legislation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMemberBioguideIdCosponsoredLegislationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMemberCongressCongressQueryKey(
  params: Parameters<typeof client.member.congress>[0],
  options?: Parameters<ReturnType<typeof client.member.congress>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/congress/{congress}', params, keyArgs] as const
}

export function getMemberCongressCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member.congress>[0],
  options?: Parameters<ReturnType<typeof client.member.congress>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberCongressCongressQueryKey>
  >({
    queryKey: getMemberCongressCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.member
        .congress(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberCongressCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member.congress>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberCongressCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member.congress>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMemberCongressCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMemberCongressCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member.congress>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberCongressCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member.congress>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMemberCongressCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMemberStateCodeQueryKey(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{stateCode}', params, keyArgs] as const
}

export function getMemberStateCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.member>[0],
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMemberStateCodeQueryKey>
  >({
    queryKey: getMemberStateCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .member(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberStateCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberStateCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMemberStateCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMemberStateCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.member>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberStateCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMemberStateCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMemberStateCodeDistrictQueryKey(
  params: Parameters<typeof client.member>[0],
  params2: Parameters<ReturnType<typeof client.member>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.member>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{stateCode}/{district}', params, params2, keyArgs] as const
}

export function getMemberStateCodeDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  params2: Parameters<ReturnType<typeof client.member>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.member>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberStateCodeDistrictQueryKey>
  >({
    queryKey: getMemberStateCodeDistrictQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .member(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberStateCodeDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  params2: Parameters<ReturnType<typeof client.member>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberStateCodeDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.member>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMemberStateCodeDistrictQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMemberStateCodeDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.member>[0],
  params2: Parameters<ReturnType<typeof client.member>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberStateCodeDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.member>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMemberStateCodeDistrictQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMemberCongressCongressStateCodeDistrictQueryKey(
  params: Parameters<typeof client.member.congress>[0],
  params2: Parameters<ReturnType<typeof client.member.congress>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'member',
    '/member/congress/{congress}/{stateCode}/{district}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getMemberCongressCongressStateCodeDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.member.congress>[0],
  params2: Parameters<ReturnType<typeof client.member.congress>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMemberCongressCongressStateCodeDistrictQueryKey>
  >({
    queryKey: getMemberCongressCongressStateCodeDistrictQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.member
        .congress(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMemberCongressCongressStateCodeDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.member.congress>[0],
  params2: Parameters<ReturnType<typeof client.member.congress>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberCongressCongressStateCodeDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMemberCongressCongressStateCodeDistrictQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMemberCongressCongressStateCodeDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.member.congress>[0],
  params2: Parameters<ReturnType<typeof client.member.congress>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMemberCongressCongressStateCodeDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMemberCongressCongressStateCodeDistrictQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseVoteQueryKey(
  options?: Parameters<(typeof client)['house-vote']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-vote', '/house-vote', keyArgs] as const
}

export function getHouseVoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-vote']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['house-vote']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['house-vote']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['house-vote']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHouseVoteQueryKey>
  >({
    queryKey: getHouseVoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-vote'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseVote<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-vote']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['house-vote']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['house-vote']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-vote']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHouseVoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHouseVote<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-vote']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['house-vote']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['house-vote']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-vote']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHouseVoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHouseVoteCongressQueryKey(
  params: Parameters<(typeof client)['house-vote']>[0],
  options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-vote', '/house-vote/{congress}', params, keyArgs] as const
}

export function getHouseVoteCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseVoteCongressQueryKey>
  >({
    queryKey: getHouseVoteCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-vote'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseVoteCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHouseVoteCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHouseVoteCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHouseVoteCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHouseVoteCongressSessionQueryKey(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-vote', '/house-vote/{congress}/{session}', params, params2, keyArgs] as const
}

export function getHouseVoteCongressSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseVoteCongressSessionQueryKey>
  >({
    queryKey: getHouseVoteCongressSessionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-vote'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseVoteCongressSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseVoteCongressSessionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseVoteCongressSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseVoteCongressSessionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseVoteCongressSessionVoteNumberQueryKey(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-vote',
    '/house-vote/{congress}/{session}/{voteNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHouseVoteCongressSessionVoteNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseVoteCongressSessionVoteNumberQueryKey>
  >({
    queryKey: getHouseVoteCongressSessionVoteNumberQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-vote'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseVoteCongressSessionVoteNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressSessionVoteNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseVoteCongressSessionVoteNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseVoteCongressSessionVoteNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressSessionVoteNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseVoteCongressSessionVoteNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseVoteCongressSessionVoteNumberMembersQueryKey(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-vote',
    '/house-vote/{congress}/{session}/{voteNumber}/members',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHouseVoteCongressSessionVoteNumberMembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseVoteCongressSessionVoteNumberMembersQueryKey>
  >({
    queryKey: getHouseVoteCongressSessionVoteNumberMembersQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-vote'](params)(params2)(params3).members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseVoteCongressSessionVoteNumberMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressSessionVoteNumberMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseVoteCongressSessionVoteNumberMembersQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseVoteCongressSessionVoteNumberMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-vote']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-vote']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseVoteCongressSessionVoteNumberMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseVoteCongressSessionVoteNumberMembersQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeQueryKey(options?: Parameters<typeof client.committee.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee', keyArgs] as const
}

export function getCommitteeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committee.get>>['error'], null>,
>(options?: Parameters<typeof client.committee.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeQueryKey>
  >({
    queryKey: getCommitteeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.committee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommittee<
  TData = Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.committee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommittee<
  TData = Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.committee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteeChamberQueryKey(
  params: Parameters<typeof client.committee>[0],
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{chamber}', params, keyArgs] as const
}

export function getCommitteeChamberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberQueryKey>
  >({
    queryKey: getCommitteeChamberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteeChamberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommitteeChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteeChamberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteeCongressQueryKey(
  params: Parameters<typeof client.committee>[0],
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{congress}', params, keyArgs] as const
}

export function getCommitteeCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCongressQueryKey>
  >({
    queryKey: getCommitteeCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteeCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommitteeCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committee>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteeCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteeCongressChamberQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{congress}/{chamber}', params, params2, keyArgs] as const
}

export function getCommitteeCongressChamberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCongressChamberQueryKey>
  >({
    queryKey: getCommitteeCongressChamberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeCongressChamberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeCongressChamberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{chamber}/{committeeCode}', params, params2, keyArgs] as const
}

export function getCommitteeChamberCommitteeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberCommitteeCodeQueryKey>
  >({
    queryKey: getCommitteeChamberCommitteeCodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamberCommitteeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeChamberCommitteeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeChamberCommitteeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeChamberCommitteeCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeCongressChamberCommitteeCodeQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.committee>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{congress}/{chamber}/{committeeCode}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCommitteeCongressChamberCommitteeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.committee>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeCongressChamberCommitteeCodeQueryKey>
  >({
    queryKey: getCommitteeCongressChamberCommitteeCodeQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeCongressChamberCommitteeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.committee>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCongressChamberCommitteeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeCongressChamberCommitteeCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeCongressChamberCommitteeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.committee>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeCongressChamberCommitteeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeCongressChamberCommitteeCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeBillsQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/bills',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeBillsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberCommitteeCodeBillsQueryKey>
  >({
    queryKey: getCommitteeChamberCommitteeCodeBillsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        .bills.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamberCommitteeCodeBills<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeBillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeChamberCommitteeCodeBillsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeChamberCommitteeCodeBills<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeBillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeChamberCommitteeCodeBillsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeReportsQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/reports',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberCommitteeCodeReportsQueryKey>
  >({
    queryKey: getCommitteeChamberCommitteeCodeReportsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamberCommitteeCodeReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeChamberCommitteeCodeReportsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeChamberCommitteeCodeReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeChamberCommitteeCodeReportsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeNominationsQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/nominations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeNominationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberCommitteeCodeNominationsQueryKey>
  >({
    queryKey: getCommitteeChamberCommitteeCodeNominationsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        .nominations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamberCommitteeCodeNominations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeNominationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeChamberCommitteeCodeNominationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeChamberCommitteeCodeNominations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeNominationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeChamberCommitteeCodeNominationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/house-communication',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeHouseCommunicationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey>
  >({
    queryKey: getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        ['house-communication'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamberCommitteeCodeHouseCommunication<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeChamberCommitteeCodeHouseCommunicationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeChamberCommitteeCodeHouseCommunication<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeChamberCommitteeCodeHouseCommunicationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/senate-communication',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeSenateCommunicationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey>
  >({
    queryKey: getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committee(params)(params2)
        ['senate-communication'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeChamberCommitteeCodeSenateCommunication<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeChamberCommitteeCodeSenateCommunicationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeChamberCommitteeCodeSenateCommunication<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.committee>[0],
  params2: Parameters<ReturnType<typeof client.committee>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeChamberCommitteeCodeSenateCommunicationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeReportQueryKey(
  options?: Parameters<(typeof client)['committee-report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-report', '/committee-report', keyArgs] as const
}

export function getCommitteeReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-report']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['committee-report']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeReportQueryKey>
  >({
    queryKey: getCommitteeReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-report'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-report']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteeReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommitteeReport<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-report']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteeReportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteeReportCongressQueryKey(
  params: Parameters<(typeof client)['committee-report']>[0],
  options?: Parameters<ReturnType<(typeof client)['committee-report']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-report', '/committee-report/{congress}', params, keyArgs] as const
}

export function getCommitteeReportCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  options?: Parameters<ReturnType<(typeof client)['committee-report']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeReportCongressQueryKey>
  >({
    queryKey: getCommitteeReportCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-report'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeReportCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['committee-report']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeReportCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeReportCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['committee-report']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeReportCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeReportCongressReportTypeQueryKey(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-report',
    '/committee-report/{congress}/{reportType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeReportCongressReportTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeReportCongressReportTypeQueryKey>
  >({
    queryKey: getCommitteeReportCongressReportTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-report'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeReportCongressReportType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressReportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeReportCongressReportTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeReportCongressReportType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressReportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeReportCongressReportTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeReportCongressReportTypeReportNumberQueryKey(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-report',
    '/committee-report/{congress}/{reportType}/{reportNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCommitteeReportCongressReportTypeReportNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberQueryKey>
  >({
    queryKey: getCommitteeReportCongressReportTypeReportNumberQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-report'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeReportCongressReportTypeReportNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeReportCongressReportTypeReportNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeReportCongressReportTypeReportNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeReportCongressReportTypeReportNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeReportCongressReportTypeReportNumberTextQueryKey(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-report',
    '/committee-report/{congress}/{reportType}/{reportNumber}/text',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCommitteeReportCongressReportTypeReportNumberTextQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberTextQueryKey>
  >({
    queryKey: getCommitteeReportCongressReportTypeReportNumberTextQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-report'](params)(params2)(params3).text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeReportCongressReportTypeReportNumberText<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeReportCongressReportTypeReportNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeReportCongressReportTypeReportNumberText<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-report']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-report']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeReportCongressReportTypeReportNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteePrintQueryKey(
  options?: Parameters<(typeof client)['committee-print']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-print', '/committee-print', keyArgs] as const
}

export function getCommitteePrintQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-print']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['committee-print']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteePrintQueryKey>
  >({
    queryKey: getCommitteePrintQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-print'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteePrint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-print']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-print']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteePrintQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommitteePrint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-print']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-print']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteePrintQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteePrintCongressQueryKey(
  params: Parameters<(typeof client)['committee-print']>[0],
  options?: Parameters<ReturnType<(typeof client)['committee-print']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-print', '/committee-print/{congress}', params, keyArgs] as const
}

export function getCommitteePrintCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  options?: Parameters<ReturnType<(typeof client)['committee-print']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteePrintCongressQueryKey>
  >({
    queryKey: getCommitteePrintCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-print'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteePrintCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['committee-print']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteePrintCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteePrintCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['committee-print']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteePrintCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteePrintCongressChamberQueryKey(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-print',
    '/committee-print/{congress}/{chamber}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteePrintCongressChamberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteePrintCongressChamberQueryKey>
  >({
    queryKey: getCommitteePrintCongressChamberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-print'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteePrintCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteePrintCongressChamberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteePrintCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteePrintCongressChamberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteePrintCongressChamberJacketNumberQueryKey(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-print',
    '/committee-print/{congress}/{chamber}/{jacketNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCommitteePrintCongressChamberJacketNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteePrintCongressChamberJacketNumberQueryKey>
  >({
    queryKey: getCommitteePrintCongressChamberJacketNumberQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-print'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteePrintCongressChamberJacketNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressChamberJacketNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteePrintCongressChamberJacketNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteePrintCongressChamberJacketNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressChamberJacketNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteePrintCongressChamberJacketNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteePrintCongressChamberJacketNumberTextQueryKey(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-print',
    '/committee-print/{congress}/{chamber}/{jacketNumber}/text',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCommitteePrintCongressChamberJacketNumberTextQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteePrintCongressChamberJacketNumberTextQueryKey>
  >({
    queryKey: getCommitteePrintCongressChamberJacketNumberTextQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-print'](params)(params2)(params3).text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteePrintCongressChamberJacketNumberText<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressChamberJacketNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteePrintCongressChamberJacketNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteePrintCongressChamberJacketNumberText<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-print']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-print']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteePrintCongressChamberJacketNumberTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteePrintCongressChamberJacketNumberTextQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeMeetingQueryKey(
  options?: Parameters<(typeof client)['committee-meeting']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-meeting', '/committee-meeting', keyArgs] as const
}

export function getCommitteeMeetingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['committee-meeting']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeMeetingQueryKey>
  >({
    queryKey: getCommitteeMeetingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-meeting'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeMeeting<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-meeting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteeMeetingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommitteeMeeting<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-meeting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteeMeetingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteeMeetingCongressQueryKey(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  options?: Parameters<ReturnType<(typeof client)['committee-meeting']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-meeting', '/committee-meeting/{congress}', params, keyArgs] as const
}

export function getCommitteeMeetingCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  options?: Parameters<ReturnType<(typeof client)['committee-meeting']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeMeetingCongressQueryKey>
  >({
    queryKey: getCommitteeMeetingCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-meeting'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeMeetingCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['committee-meeting']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeMeetingCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeMeetingCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['committee-meeting']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeMeetingCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeMeetingCongressChamberQueryKey(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-meeting',
    '/committee-meeting/{congress}/{chamber}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommitteeMeetingCongressChamberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeMeetingCongressChamberQueryKey>
  >({
    queryKey: getCommitteeMeetingCongressChamberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-meeting'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeMeetingCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeMeetingCongressChamberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeMeetingCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeMeetingCongressChamberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteeMeetingCongressChamberEventIdQueryKey(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-meeting',
    '/committee-meeting/{congress}/{chamber}/{eventId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCommitteeMeetingCongressChamberEventIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteeMeetingCongressChamberEventIdQueryKey>
  >({
    queryKey: getCommitteeMeetingCongressChamberEventIdQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['committee-meeting'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteeMeetingCongressChamberEventId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingCongressChamberEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteeMeetingCongressChamberEventIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteeMeetingCongressChamberEventId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['committee-meeting']>[0],
  params2: Parameters<ReturnType<(typeof client)['committee-meeting']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteeMeetingCongressChamberEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteeMeetingCongressChamberEventIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHearingQueryKey(options?: Parameters<typeof client.hearing.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hearing', '/hearing', keyArgs] as const
}

export function getHearingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hearing.get>>['error'], null>,
>(options?: Parameters<typeof client.hearing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHearingQueryKey>
  >({
    queryKey: getHearingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hearing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHearing<
  TData = Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hearing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHearingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hearing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHearingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHearing<
  TData = Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hearing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHearingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hearing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHearingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHearingCongressQueryKey(
  params: Parameters<typeof client.hearing>[0],
  options?: Parameters<ReturnType<typeof client.hearing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hearing', '/hearing/{congress}', params, keyArgs] as const
}

export function getHearingCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hearing>[0],
  options?: Parameters<ReturnType<typeof client.hearing>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHearingCongressQueryKey>
  >({
    queryKey: getHearingCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hearing(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHearingCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hearing>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHearingCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hearing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHearingCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHearingCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hearing>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHearingCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hearing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHearingCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHearingCongressChamberQueryKey(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.hearing>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hearing', '/hearing/{congress}/{chamber}', params, params2, keyArgs] as const
}

export function getHearingCongressChamberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.hearing>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHearingCongressChamberQueryKey>
  >({
    queryKey: getHearingCongressChamberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hearing(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHearingCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHearingCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.hearing>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHearingCongressChamberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHearingCongressChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHearingCongressChamberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.hearing>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHearingCongressChamberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHearingCongressChamberJacketNumberQueryKey(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hearing',
    '/hearing/{congress}/{chamber}/{jacketNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHearingCongressChamberJacketNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHearingCongressChamberJacketNumberQueryKey>
  >({
    queryKey: getHearingCongressChamberJacketNumberQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hearing(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHearingCongressChamberJacketNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHearingCongressChamberJacketNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHearingCongressChamberJacketNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHearingCongressChamberJacketNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hearing>[0],
  params2: Parameters<ReturnType<typeof client.hearing>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHearingCongressChamberJacketNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHearingCongressChamberJacketNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCongressionalRecordQueryKey(
  options?: Parameters<(typeof client)['congressional-record']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congressional-record', '/congressional-record', keyArgs] as const
}

export function getCongressionalRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['congressional-record']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['congressional-record']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCongressionalRecordQueryKey>
  >({
    queryKey: getCongressionalRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['congressional-record'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCongressionalRecord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['congressional-record']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCongressionalRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCongressionalRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCongressionalRecord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['congressional-record']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCongressionalRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCongressionalRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDailyCongressionalRecordQueryKey(
  options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['daily-congressional-record', '/daily-congressional-record', keyArgs] as const
}

export function getDailyCongressionalRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDailyCongressionalRecordQueryKey>
  >({
    queryKey: getDailyCongressionalRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['daily-congressional-record'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDailyCongressionalRecord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDailyCongressionalRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDailyCongressionalRecord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDailyCongressionalRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDailyCongressionalRecordVolumeNumberQueryKey(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  options?: Parameters<ReturnType<(typeof client)['daily-congressional-record']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'daily-congressional-record',
    '/daily-congressional-record/{volumeNumber}',
    params,
    keyArgs,
  ] as const
}

export function getDailyCongressionalRecordVolumeNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  options?: Parameters<ReturnType<(typeof client)['daily-congressional-record']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDailyCongressionalRecordVolumeNumberQueryKey>
  >({
    queryKey: getDailyCongressionalRecordVolumeNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['daily-congressional-record'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDailyCongressionalRecordVolumeNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordVolumeNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['daily-congressional-record']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDailyCongressionalRecordVolumeNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDailyCongressionalRecordVolumeNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordVolumeNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['daily-congressional-record']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDailyCongressionalRecordVolumeNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'daily-congressional-record',
    '/daily-congressional-record/{volumeNumber}/{issueNumber}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey>
  >({
    queryKey: getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['daily-congressional-record'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDailyCongressionalRecordVolumeNumberIssueNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDailyCongressionalRecordVolumeNumberIssueNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDailyCongressionalRecordVolumeNumberIssueNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDailyCongressionalRecordVolumeNumberIssueNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'daily-congressional-record',
    '/daily-congressional-record/{volumeNumber}/{issueNumber}/articles',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey>
  >({
    queryKey: getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['daily-congressional-record'](params)(
        params2,
      ).articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDailyCongressionalRecordVolumeNumberIssueNumberArticles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['daily-congressional-record']>
              >['articles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDailyCongressionalRecordVolumeNumberIssueNumberArticles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['daily-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['daily-congressional-record']>
              >['articles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoundCongressionalRecordQueryKey(
  options?: Parameters<(typeof client)['bound-congressional-record']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bound-congressional-record', '/bound-congressional-record', keyArgs] as const
}

export function getBoundCongressionalRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['bound-congressional-record']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoundCongressionalRecordQueryKey>
  >({
    queryKey: getBoundCongressionalRecordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bound-congressional-record'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBoundCongressionalRecord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bound-congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBoundCongressionalRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBoundCongressionalRecord<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bound-congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBoundCongressionalRecordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBoundCongressionalRecordYearQueryKey(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  options?: Parameters<ReturnType<(typeof client)['bound-congressional-record']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bound-congressional-record',
    '/bound-congressional-record/{year}',
    params,
    keyArgs,
  ] as const
}

export function getBoundCongressionalRecordYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  options?: Parameters<ReturnType<(typeof client)['bound-congressional-record']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoundCongressionalRecordYearQueryKey>
  >({
    queryKey: getBoundCongressionalRecordYearQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bound-congressional-record'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBoundCongressionalRecordYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bound-congressional-record']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBoundCongressionalRecordYearQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoundCongressionalRecordYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bound-congressional-record']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBoundCongressionalRecordYearQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoundCongressionalRecordYearMonthQueryKey(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bound-congressional-record',
    '/bound-congressional-record/{year}/{month}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBoundCongressionalRecordYearMonthQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoundCongressionalRecordYearMonthQueryKey>
  >({
    queryKey: getBoundCongressionalRecordYearMonthQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bound-congressional-record'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBoundCongressionalRecordYearMonth<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordYearMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBoundCongressionalRecordYearMonthQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoundCongressionalRecordYearMonth<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordYearMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBoundCongressionalRecordYearMonthQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBoundCongressionalRecordYearMonthDayQueryKey(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bound-congressional-record',
    '/bound-congressional-record/{year}/{month}/{day}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBoundCongressionalRecordYearMonthDayQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBoundCongressionalRecordYearMonthDayQueryKey>
  >({
    queryKey: getBoundCongressionalRecordYearMonthDayQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bound-congressional-record'](params)(params2)(
        params3,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBoundCongressionalRecordYearMonthDay<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordYearMonthDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBoundCongressionalRecordYearMonthDayQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBoundCongressionalRecordYearMonthDay<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bound-congressional-record']>[0],
  params2: Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBoundCongressionalRecordYearMonthDayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBoundCongressionalRecordYearMonthDayQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseCommunicationQueryKey(
  options?: Parameters<(typeof client)['house-communication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-communication', '/house-communication', keyArgs] as const
}

export function getHouseCommunicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['house-communication']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['house-communication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseCommunicationQueryKey>
  >({
    queryKey: getHouseCommunicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-communication'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseCommunication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['house-communication']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-communication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHouseCommunicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHouseCommunication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['house-communication']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-communication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHouseCommunicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHouseCommunicationCongressQueryKey(
  params: Parameters<(typeof client)['house-communication']>[0],
  options?: Parameters<ReturnType<(typeof client)['house-communication']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-communication', '/house-communication/{congress}', params, keyArgs] as const
}

export function getHouseCommunicationCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  options?: Parameters<ReturnType<(typeof client)['house-communication']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseCommunicationCongressQueryKey>
  >({
    queryKey: getHouseCommunicationCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-communication'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseCommunicationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-communication']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseCommunicationCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseCommunicationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-communication']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseCommunicationCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseCommunicationCongressCommunicationTypeQueryKey(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-communication',
    '/house-communication/{congress}/{communicationType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getHouseCommunicationCongressCommunicationTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseCommunicationCongressCommunicationTypeQueryKey>
  >({
    queryKey: getHouseCommunicationCongressCommunicationTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-communication'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseCommunicationCongressCommunicationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationCongressCommunicationTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseCommunicationCongressCommunicationTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseCommunicationCongressCommunicationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationCongressCommunicationTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseCommunicationCongressCommunicationTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-communication',
    '/house-communication/{congress}/{communicationType}/{communicationNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey>
  >({
    queryKey: getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-communication'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseCommunicationCongressCommunicationTypeCommunicationNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseCommunicationCongressCommunicationTypeCommunicationNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['house-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseRequirementQueryKey(
  options?: Parameters<(typeof client)['house-requirement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-requirement', '/house-requirement', keyArgs] as const
}

export function getHouseRequirementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['house-requirement']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['house-requirement']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseRequirementQueryKey>
  >({
    queryKey: getHouseRequirementQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-requirement'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseRequirement<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['house-requirement']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseRequirementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-requirement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHouseRequirementQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHouseRequirement<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['house-requirement']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseRequirementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-requirement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHouseRequirementQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHouseRequirementRequirementNumberQueryKey(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: Parameters<ReturnType<(typeof client)['house-requirement']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-requirement', '/house-requirement/{requirementNumber}', params, keyArgs] as const
}

export function getHouseRequirementRequirementNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: Parameters<ReturnType<(typeof client)['house-requirement']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseRequirementRequirementNumberQueryKey>
  >({
    queryKey: getHouseRequirementRequirementNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-requirement'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHouseRequirementRequirementNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseRequirementRequirementNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-requirement']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseRequirementRequirementNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseRequirementRequirementNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseRequirementRequirementNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-requirement']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseRequirementRequirementNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-requirement',
    '/house-requirement/{requirementNumber}/matching-communications',
    params,
    keyArgs,
  ] as const
}

export function getHouseRequirementRequirementNumberMatchingCommunicationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey>
  >({
    queryKey: getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['house-requirement'](params)[
        'matching-communications'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHouseRequirementRequirementNumberMatchingCommunications<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHouseRequirementRequirementNumberMatchingCommunicationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHouseRequirementRequirementNumberMatchingCommunications<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['house-requirement']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHouseRequirementRequirementNumberMatchingCommunicationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSenateCommunicationQueryKey(
  options?: Parameters<(typeof client)['senate-communication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senate-communication', '/senate-communication', keyArgs] as const
}

export function getSenateCommunicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['senate-communication']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['senate-communication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSenateCommunicationQueryKey>
  >({
    queryKey: getSenateCommunicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['senate-communication'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenateCommunication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['senate-communication']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSenateCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['senate-communication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSenateCommunicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSenateCommunication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['senate-communication']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSenateCommunicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['senate-communication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSenateCommunicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSenateCommunicationCongressQueryKey(
  params: Parameters<(typeof client)['senate-communication']>[0],
  options?: Parameters<ReturnType<(typeof client)['senate-communication']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senate-communication', '/senate-communication/{congress}', params, keyArgs] as const
}

export function getSenateCommunicationCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  options?: Parameters<ReturnType<(typeof client)['senate-communication']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSenateCommunicationCongressQueryKey>
  >({
    queryKey: getSenateCommunicationCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['senate-communication'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenateCommunicationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSenateCommunicationCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['senate-communication']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSenateCommunicationCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSenateCommunicationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSenateCommunicationCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['senate-communication']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSenateCommunicationCongressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSenateCommunicationCongressCommunicationTypeQueryKey(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'senate-communication',
    '/senate-communication/{congress}/{communicationType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSenateCommunicationCongressCommunicationTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSenateCommunicationCongressCommunicationTypeQueryKey>
  >({
    queryKey: getSenateCommunicationCongressCommunicationTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['senate-communication'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenateCommunicationCongressCommunicationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSenateCommunicationCongressCommunicationTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSenateCommunicationCongressCommunicationTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSenateCommunicationCongressCommunicationType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSenateCommunicationCongressCommunicationTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSenateCommunicationCongressCommunicationTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'senate-communication',
    '/senate-communication/{congress}/{communicationType}/{communicationNumber}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey>
  >({
    queryKey: getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['senate-communication'](params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenateCommunicationCongressCommunicationTypeCommunicationNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSenateCommunicationCongressCommunicationTypeCommunicationNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['senate-communication']>[0],
  params2: Parameters<ReturnType<(typeof client)['senate-communication']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNominationQueryKey(options?: Parameters<typeof client.nomination.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nomination', '/nomination', keyArgs] as const
}

export function getNominationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nomination.get>>['error'], null>,
>(options?: Parameters<typeof client.nomination.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNominationQueryKey>
  >({
    queryKey: getNominationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nomination.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNomination<
  TData = Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nomination.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNominationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nomination.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNominationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNomination<
  TData = Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nomination.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNominationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nomination.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNominationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNominationCongressQueryKey(
  params: Parameters<typeof client.nomination>[0],
  options?: Parameters<ReturnType<typeof client.nomination>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nomination', '/nomination/{congress}', params, keyArgs] as const
}

export function getNominationCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nomination>[0],
  options?: Parameters<ReturnType<typeof client.nomination>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNominationCongressQueryKey>
  >({
    queryKey: getNominationCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nomination(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNominationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nomination>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nomination>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNominationCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNominationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nomination>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nomination>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNominationCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNominationCongressNominationNumberQueryKey(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNominationCongressNominationNumberQueryKey>
  >({
    queryKey: getNominationCongressNominationNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nomination(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNominationCongressNominationNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNominationCongressNominationNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNominationCongressNominationNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNominationCongressNominationNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberOrdinalQueryKey(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/{ordinal}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberOrdinalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNominationCongressNominationNumberOrdinalQueryKey>
  >({
    queryKey: getNominationCongressNominationNumberOrdinalQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nomination(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNominationCongressNominationNumberOrdinal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberOrdinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNominationCongressNominationNumberOrdinalQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNominationCongressNominationNumberOrdinal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberOrdinalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNominationCongressNominationNumberOrdinalQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberActionsQueryKey(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/actions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNominationCongressNominationNumberActionsQueryKey>
  >({
    queryKey: getNominationCongressNominationNumberActionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nomination(params)(params2)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNominationCongressNominationNumberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNominationCongressNominationNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNominationCongressNominationNumberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNominationCongressNominationNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberCommitteesQueryKey(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/committees',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberCommitteesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNominationCongressNominationNumberCommitteesQueryKey>
  >({
    queryKey: getNominationCongressNominationNumberCommitteesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nomination(params)(params2)
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNominationCongressNominationNumberCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNominationCongressNominationNumberCommitteesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNominationCongressNominationNumberCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNominationCongressNominationNumberCommitteesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberHearingsQueryKey(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/hearings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberHearingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNominationCongressNominationNumberHearingsQueryKey>
  >({
    queryKey: getNominationCongressNominationNumberHearingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nomination(params)(params2)
        .hearings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNominationCongressNominationNumberHearings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberHearingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNominationCongressNominationNumberHearingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNominationCongressNominationNumberHearings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.nomination>[0],
  params2: Parameters<ReturnType<typeof client.nomination>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNominationCongressNominationNumberHearingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNominationCongressNominationNumberHearingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrsreportQueryKey(options?: Parameters<typeof client.crsreport.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crsreport', '/crsreport', keyArgs] as const
}

export function getCrsreportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsreport.get>>['error'], null>,
>(options?: Parameters<typeof client.crsreport.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrsreportQueryKey>
  >({
    queryKey: getCrsreportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crsreport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrsreport<
  TData = Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsreport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrsreportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crsreport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrsreportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrsreport<
  TData = Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsreport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrsreportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crsreport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrsreportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrsreportReportNumberQueryKey(
  params: Parameters<typeof client.crsreport>[0],
  options?: Parameters<ReturnType<typeof client.crsreport>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crsreport', '/crsreport/{reportNumber}', params, keyArgs] as const
}

export function getCrsreportReportNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crsreport>[0],
  options?: Parameters<ReturnType<typeof client.crsreport>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrsreportReportNumberQueryKey>
  >({
    queryKey: getCrsreportReportNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .crsreport(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrsreportReportNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crsreport>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrsreportReportNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crsreport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrsreportReportNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrsreportReportNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crsreport>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrsreportReportNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crsreport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrsreportReportNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTreatyQueryKey(options?: Parameters<typeof client.treaty.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['treaty', '/treaty', keyArgs] as const
}

export function getTreatyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.treaty.get>>['error'], null>,
>(options?: Parameters<typeof client.treaty.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyQueryKey>
  >({
    queryKey: getTreatyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.treaty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTreaty<
  TData = Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.treaty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.treaty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTreatyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTreaty<
  TData = Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.treaty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.treaty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTreatyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTreatyCongressQueryKey(
  params: Parameters<typeof client.treaty>[0],
  options?: Parameters<ReturnType<typeof client.treaty>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['treaty', '/treaty/{congress}', params, keyArgs] as const
}

export function getTreatyCongressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.treaty>[0],
  options?: Parameters<ReturnType<typeof client.treaty>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyCongressQueryKey>
  >({
    queryKey: getTreatyCongressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .treaty(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTreatyCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.treaty>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.treaty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTreatyCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTreatyCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.treaty>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.treaty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTreatyCongressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberQueryKey(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['treaty', '/treaty/{congress}/{treatyNumber}', params, params2, keyArgs] as const
}

export function getTreatyCongressTreatyNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyCongressTreatyNumberQueryKey>
  >({
    queryKey: getTreatyCongressTreatyNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .treaty(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTreatyCongressTreatyNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTreatyCongressTreatyNumberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTreatyCongressTreatyNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTreatyCongressTreatyNumberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberTreatySuffixQueryKey(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/{treatySuffix}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberTreatySuffixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixQueryKey>
  >({
    queryKey: getTreatyCongressTreatyNumberTreatySuffixQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .treaty(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTreatyCongressTreatyNumberTreatySuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTreatyCongressTreatyNumberTreatySuffixQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTreatyCongressTreatyNumberTreatySuffix<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTreatyCongressTreatyNumberTreatySuffixQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberActionsQueryKey(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['treaty', '/treaty/{congress}/{treatyNumber}/actions', params, params2, keyArgs] as const
}

export function getTreatyCongressTreatyNumberActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyCongressTreatyNumberActionsQueryKey>
  >({
    queryKey: getTreatyCongressTreatyNumberActionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .treaty(params)(params2)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTreatyCongressTreatyNumberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTreatyCongressTreatyNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTreatyCongressTreatyNumberActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTreatyCongressTreatyNumberActionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/{treatySuffix}/actions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberTreatySuffixActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey>
  >({
    queryKey: getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .treaty(params)(params2)(params3)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTreatyCongressTreatyNumberTreatySuffixActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTreatyCongressTreatyNumberTreatySuffixActionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTreatyCongressTreatyNumberTreatySuffixActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTreatyCongressTreatyNumberTreatySuffixActionsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberCommitteesQueryKey(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/committees',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberCommitteesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTreatyCongressTreatyNumberCommitteesQueryKey>
  >({
    queryKey: getTreatyCongressTreatyNumberCommitteesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .treaty(params)(params2)
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTreatyCongressTreatyNumberCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTreatyCongressTreatyNumberCommitteesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTreatyCongressTreatyNumberCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.treaty>[0],
  params2: Parameters<ReturnType<typeof client.treaty>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTreatyCongressTreatyNumberCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTreatyCongressTreatyNumberCommitteesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
