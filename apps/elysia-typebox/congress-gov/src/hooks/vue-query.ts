import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getBillQueryOptions(options?: Parameters<typeof client.bill.get>[0]) {
  return {
    queryKey: getBillQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bill.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBill<
  TData = Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bill.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bill.get>>, { error: null }>['data'],
          ReturnType<typeof getBillQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bill.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bill.get({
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

export function getBillCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  options?: Parameters<ReturnType<typeof client.bill>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bill', '/bill/{congress}', toValue(params), keyArgs] as const
}

export function getBillCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  options?: Parameters<ReturnType<typeof client.bill>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBillCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bill>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bill>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBillCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bill>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bill>>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillCongressBillTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bill>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBillCongressBillTypeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/actions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberActionsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['actions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberActionsQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberAmendmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/amendments',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberAmendmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberAmendmentsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .amendments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['amendments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberAmendmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberAmendmentsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .amendments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberCommitteesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/committees',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberCommitteesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberCommitteesQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['committees']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberCommitteesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberCommitteesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .committees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberCosponsorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/cosponsors',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberCosponsorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberCosponsorsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .cosponsors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['cosponsors']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberCosponsorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberCosponsorsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .cosponsors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberRelatedbillsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/relatedbills',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberRelatedbillsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberRelatedbillsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .relatedbills.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.bill>>>['relatedbills']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberRelatedbillsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberRelatedbillsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .relatedbills.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberSubjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/subjects',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberSubjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberSubjectsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['subjects']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberSubjectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberSubjectsQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .subjects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberSummariesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/summaries',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberSummariesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberSummariesQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .summaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['summaries']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberSummariesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberSummariesQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .summaries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberTextQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/text',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberTextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberTextQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['text']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberTextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberTextQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .text.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillCongressBillTypeBillNumberTitlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bill',
    '/bill/{congress}/{billType}/{billNumber}/titles',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBillCongressBillTypeBillNumberTitlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBillCongressBillTypeBillNumberTitlesQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bill(toValue(params))(toValue(params2))(toValue(params3))
        .titles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.bill>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bill>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.bill>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bill>>>['titles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBillCongressBillTypeBillNumberTitlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBillCongressBillTypeBillNumberTitlesQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bill(toValue(params))(toValue(params2))(toValue(params3))
          .titles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLawCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  options?: Parameters<ReturnType<typeof client.law>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law', '/law/{congress}', toValue(params), keyArgs] as const
}

export function getLawCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  options?: Parameters<ReturnType<typeof client.law>['get']>[0],
) {
  return {
    queryKey: computed(() => getLawCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .law(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLawCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLawCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLawCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .law(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLawCongressLawTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.law>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law', '/law/{congress}/{lawType}', toValue(params), toValue(params2), keyArgs] as const
}

export function getLawCongressLawTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.law>>['get']>[0],
) {
  return {
    queryKey: computed(() => getLawCongressLawTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .law(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.law>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLawCongressLawTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLawCongressLawTypeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .law(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLawCongressLawTypeLawNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.law>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'law',
    '/law/{congress}/{lawType}/{lawNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getLawCongressLawTypeLawNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.law>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getLawCongressLawTypeLawNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .law(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.law>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.law>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.law>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLawCongressLawTypeLawNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLawCongressLawTypeLawNumberQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .law(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentQueryKey(options?: Parameters<typeof client.amendment.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amendment', '/amendment', keyArgs] as const
}

export function getAmendmentQueryOptions(options?: Parameters<typeof client.amendment.get>[0]) {
  return {
    queryKey: getAmendmentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.amendment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAmendment<
  TData = Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.amendment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.amendment.get>>, { error: null }>['data'],
          ReturnType<typeof getAmendmentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.amendment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAmendmentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.amendment.get({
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

export function getAmendmentCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  options?: Parameters<ReturnType<typeof client.amendment>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['amendment', '/amendment/{congress}', toValue(params), keyArgs] as const
}

export function getAmendmentCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  options?: Parameters<ReturnType<typeof client.amendment>['get']>[0],
) {
  return {
    queryKey: computed(() => getAmendmentCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAmendmentCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.amendment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.amendment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAmendmentCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.amendment>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.amendment>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAmendmentCongressAmendmentTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.amendment>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressAmendmentTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAmendmentCongressAmendmentTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAmendmentCongressAmendmentTypeAmendmentNumberQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/actions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))(toValue(params2))(toValue(params3))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAmendmentCongressAmendmentTypeAmendmentNumberActionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))(toValue(params2))(toValue(params3))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/cosponsors',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))(toValue(params2))(toValue(params3))
        .cosponsors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['cosponsors']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))(toValue(params2))(toValue(params3))
          .cosponsors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/amendments',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))(toValue(params2))(toValue(params3))
        .amendments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['amendments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))(toValue(params2))(toValue(params3))
          .amendments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'amendment',
    '/amendment/{congress}/{amendmentType}/{amendmentNumber}/text',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .amendment(toValue(params))(toValue(params2))(toValue(params3))
        .text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.amendment>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.amendment>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.amendment>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.amendment>>>['text']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAmendmentCongressAmendmentTypeAmendmentNumberTextQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .amendment(toValue(params))(toValue(params2))(toValue(params3))
          .text.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSummariesQueryKey(options?: Parameters<typeof client.summaries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries', keyArgs] as const
}

export function getSummariesQueryOptions(options?: Parameters<typeof client.summaries.get>[0]) {
  return {
    queryKey: getSummariesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.summaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSummaries<
  TData = Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.summaries.get>>, { error: null }>['data'],
          ReturnType<typeof getSummariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSummariesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.summaries.get({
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

export function getSummariesCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.summaries>[0]>,
  options?: Parameters<ReturnType<typeof client.summaries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['summaries', '/summaries/{congress}', toValue(params), keyArgs] as const
}

export function getSummariesCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.summaries>[0]>,
  options?: Parameters<ReturnType<typeof client.summaries>['get']>[0],
) {
  return {
    queryKey: computed(() => getSummariesCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .summaries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSummariesCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.summaries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.summaries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSummariesCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.summaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSummariesCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .summaries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSummariesCongressBillTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.summaries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.summaries>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.summaries>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'summaries',
    '/summaries/{congress}/{billType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSummariesCongressBillTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.summaries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.summaries>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.summaries>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSummariesCongressBillTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .summaries(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.summaries>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.summaries>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.summaries>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSummariesCongressBillTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSummariesCongressBillTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .summaries(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCongressQueryKey(options?: Parameters<typeof client.congress.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congress', '/congress', keyArgs] as const
}

export function getCongressQueryOptions(options?: Parameters<typeof client.congress.get>[0]) {
  return {
    queryKey: getCongressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.congress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCongress<
  TData = Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.congress.get>>, { error: null }>['data'],
          ReturnType<typeof getCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.congress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCongressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.congress.get({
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

export function getCongressCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.congress>[0]>,
  options?: Parameters<ReturnType<typeof client.congress>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congress', '/congress/{congress}', toValue(params), keyArgs] as const
}

export function getCongressCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.congress>[0]>,
  options?: Parameters<ReturnType<typeof client.congress>['get']>[0],
) {
  return {
    queryKey: computed(() => getCongressCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .congress(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCongressCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.congress>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.congress>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCongressCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.congress>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCongressCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .congress(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCongressCurrentQueryKey(
  options?: Parameters<typeof client.congress.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['congress', '/congress/current', keyArgs] as const
}

export function getCongressCurrentQueryOptions(
  options?: Parameters<typeof client.congress.current.get>[0],
) {
  return {
    queryKey: getCongressCurrentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.congress.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCongressCurrent<
  TData = Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.congress.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.congress.current.get>>, { error: null }>['data'],
          ReturnType<typeof getCongressCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.congress.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCongressCurrentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.congress.current.get({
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

export function getMemberQueryKey(options?: Parameters<typeof client.member.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member', keyArgs] as const
}

export function getMemberQueryOptions(options?: Parameters<typeof client.member.get>[0]) {
  return {
    queryKey: getMemberQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.member.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMember<
  TData = Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.member.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.member.get>>, { error: null }>['data'],
          ReturnType<typeof getMemberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.member.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMemberQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.member.get({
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

export function getMemberBioguideIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{bioguideId}', toValue(params), keyArgs] as const
}

export function getMemberBioguideIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  return {
    queryKey: computed(() => getMemberBioguideIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .member(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMemberBioguideId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberBioguideIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMemberBioguideIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .member(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMemberBioguideIdSponsoredLegislationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['sponsored-legislation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{bioguideId}/sponsored-legislation', toValue(params), keyArgs] as const
}

export function getMemberBioguideIdSponsoredLegislationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['sponsored-legislation']['get']>[0],
) {
  return {
    queryKey: computed(() => getMemberBioguideIdSponsoredLegislationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .member(toValue(params))
        ['sponsored-legislation'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['sponsored-legislation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberBioguideIdSponsoredLegislationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMemberBioguideIdSponsoredLegislationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .member(toValue(params))
          ['sponsored-legislation'].get({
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

export function getMemberBioguideIdCosponsoredLegislationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['cosponsored-legislation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'member',
    '/member/{bioguideId}/cosponsored-legislation',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMemberBioguideIdCosponsoredLegislationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['cosponsored-legislation']['get']>[0],
) {
  return {
    queryKey: computed(() => getMemberBioguideIdCosponsoredLegislationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .member(toValue(params))
        ['cosponsored-legislation'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['cosponsored-legislation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberBioguideIdCosponsoredLegislationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMemberBioguideIdCosponsoredLegislationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .member(toValue(params))
          ['cosponsored-legislation'].get({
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

export function getMemberCongressCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member.congress>[0]>,
  options?: Parameters<ReturnType<typeof client.member.congress>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/congress/{congress}', toValue(params), keyArgs] as const
}

export function getMemberCongressCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member.congress>[0]>,
  options?: Parameters<ReturnType<typeof client.member.congress>['get']>[0],
) {
  return {
    queryKey: computed(() => getMemberCongressCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.member
        .congress(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.member.congress>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member.congress>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberCongressCongressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMemberCongressCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.member
          .congress(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMemberStateCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['member', '/member/{stateCode}', toValue(params), keyArgs] as const
}

export function getMemberStateCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: Parameters<ReturnType<typeof client.member>['get']>[0],
) {
  return {
    queryKey: computed(() => getMemberStateCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .member(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMemberStateCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.member>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.member>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberStateCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.member>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMemberStateCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .member(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMemberStateCodeDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.member>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.member>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'member',
    '/member/{stateCode}/{district}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMemberStateCodeDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.member>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.member>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMemberStateCodeDistrictQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .member(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.member>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.member>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.member>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberStateCodeDistrictQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMemberStateCodeDistrictQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .member(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMemberCongressCongressStateCodeDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.member.congress>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.member.congress>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'member',
    '/member/congress/{congress}/{stateCode}/{district}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getMemberCongressCongressStateCodeDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.member.congress>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.member.congress>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMemberCongressCongressStateCodeDistrictQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.member
        .congress(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.member.congress>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.member.congress>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.member.congress>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.member.congress>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMemberCongressCongressStateCodeDistrictQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMemberCongressCongressStateCodeDistrictQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.member
          .congress(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getHouseVoteQueryOptions(
  options?: Parameters<(typeof client)['house-vote']['get']>[0],
) {
  return {
    queryKey: getHouseVoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-vote'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['house-vote']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['house-vote']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseVoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-vote']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHouseVoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-vote'].get({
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

export function getHouseVoteCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['house-vote', '/house-vote/{congress}', toValue(params), keyArgs] as const
}

export function getHouseVoteCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHouseVoteCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-vote'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['house-vote']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseVoteCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['house-vote']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHouseVoteCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-vote'](toValue(params)).get({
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

export function getHouseVoteCongressSessionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-vote',
    '/house-vote/{congress}/{session}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHouseVoteCongressSessionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getHouseVoteCongressSessionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-vote'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseVoteCongressSessionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHouseVoteCongressSessionQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-vote'](toValue(params))(toValue(params2)).get({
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

export function getHouseVoteCongressSessionVoteNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-vote',
    '/house-vote/{congress}/{session}/{voteNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHouseVoteCongressSessionVoteNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getHouseVoteCongressSessionVoteNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-vote'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseVoteCongressSessionVoteNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHouseVoteCongressSessionVoteNumberQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-vote'](toValue(params))(toValue(params2))(
          toValue(params3),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHouseVoteCongressSessionVoteNumberMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-vote',
    '/house-vote/{congress}/{session}/{voteNumber}/members',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHouseVoteCongressSessionVoteNumberMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHouseVoteCongressSessionVoteNumberMembersQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-vote'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-vote']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-vote']>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<(typeof client)['house-vote']>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client)['house-vote']>>>['members']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseVoteCongressSessionVoteNumberMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHouseVoteCongressSessionVoteNumberMembersQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-vote'](toValue(params))(toValue(params2))(
          toValue(params3),
        ).members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeQueryKey(options?: Parameters<typeof client.committee.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee', keyArgs] as const
}

export function getCommitteeQueryOptions(options?: Parameters<typeof client.committee.get>[0]) {
  return {
    queryKey: getCommitteeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.committee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommittee<
  TData = Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.committee.get>>, { error: null }>['data'],
          ReturnType<typeof getCommitteeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.committee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommitteeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.committee.get({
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

export function getCommitteeChamberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{chamber}', toValue(params), keyArgs] as const
}

export function getCommitteeChamberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeChamberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeChamber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options?: {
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
          ReturnType<typeof getCommitteeChamberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeChamberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee', '/committee/{congress}', toValue(params), keyArgs] as const
}

export function getCommitteeCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options?: Parameters<ReturnType<typeof client.committee>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommitteeCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committee>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  options?: {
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
          ReturnType<typeof getCommitteeCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committee>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommitteeCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCongressChamberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{congress}/{chamber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeCongressChamberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeCongressChamberQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCongressChamberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCommitteeCongressChamberQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeChamberCommitteeCodeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeChamberCommitteeCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeChamberCommitteeCodeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeCongressChamberCommitteeCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.committee>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{congress}/{chamber}/{committeeCode}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCommitteeCongressChamberCommitteeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.committee>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeCongressChamberCommitteeCodeQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.committee>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.committee>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeCongressChamberCommitteeCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeCongressChamberCommitteeCodeQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeBillsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/bills',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeBillsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeChamberCommitteeCodeBillsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        .bills.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['bills']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeChamberCommitteeCodeBillsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeChamberCommitteeCodeBillsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          .bills.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/reports',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeChamberCommitteeCodeReportsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.committee>>['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeChamberCommitteeCodeReportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeChamberCommitteeCodeReportsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          .reports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeNominationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/nominations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeNominationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeChamberCommitteeCodeNominationsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        .nominations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.committee>>['nominations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeChamberCommitteeCodeNominationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeChamberCommitteeCodeNominationsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          .nominations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/house-communication',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeHouseCommunicationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        ['house-communication'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.committee>>['house-communication']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeChamberCommitteeCodeHouseCommunicationQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          ['house-communication'].get({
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

export function getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee',
    '/committee/{chamber}/{committeeCode}/senate-communication',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeChamberCommitteeCodeSenateCommunicationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .committee(toValue(params))(toValue(params2))
        ['senate-communication'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.committee>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.committee>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.committee>>['senate-communication']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeChamberCommitteeCodeSenateCommunicationQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .committee(toValue(params))(toValue(params2))
          ['senate-communication'].get({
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

export function getCommitteeReportQueryKey(
  options?: Parameters<(typeof client)['committee-report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-report', '/committee-report', keyArgs] as const
}

export function getCommitteeReportQueryOptions(
  options?: Parameters<(typeof client)['committee-report']['get']>[0],
) {
  return {
    queryKey: getCommitteeReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-report'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['committee-report']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommitteeReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-report'].get({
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

export function getCommitteeReportCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['committee-report']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-report', '/committee-report/{congress}', toValue(params), keyArgs] as const
}

export function getCommitteeReportCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['committee-report']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeReportCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-report'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['committee-report']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeReportCongressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCommitteeReportCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-report'](toValue(params)).get({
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

export function getCommitteeReportCongressReportTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-report',
    '/committee-report/{congress}/{reportType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeReportCongressReportTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeReportCongressReportTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-report'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeReportCongressReportTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeReportCongressReportTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-report'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeReportCongressReportTypeReportNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-report',
    '/committee-report/{congress}/{reportType}/{reportNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCommitteeReportCongressReportTypeReportNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeReportCongressReportTypeReportNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-report'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeReportCongressReportTypeReportNumberQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-report'](toValue(params))(toValue(params2))(
          toValue(params3),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeReportCongressReportTypeReportNumberTextQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-report',
    '/committee-report/{congress}/{reportType}/{reportNumber}/text',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCommitteeReportCongressReportTypeReportNumberTextQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-report']>>>['text']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeReportCongressReportTypeReportNumberTextQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-report'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-report']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-report']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-report']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client)['committee-report']>>
                >['text']['get']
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
                  ReturnType<ReturnType<(typeof client)['committee-report']>>
                >['text']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeReportCongressReportTypeReportNumberTextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeReportCongressReportTypeReportNumberTextQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-report'](toValue(params))(toValue(params2))(
          toValue(params3),
        ).text.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getCommitteePrintQueryOptions(
  options?: Parameters<(typeof client)['committee-print']['get']>[0],
) {
  return {
    queryKey: getCommitteePrintQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-print'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['committee-print']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteePrintQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-print']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommitteePrintQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-print'].get({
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

export function getCommitteePrintCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['committee-print']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-print', '/committee-print/{congress}', toValue(params), keyArgs] as const
}

export function getCommitteePrintCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['committee-print']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteePrintCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-print'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['committee-print']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteePrintCongressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCommitteePrintCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-print'](toValue(params)).get({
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

export function getCommitteePrintCongressChamberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-print',
    '/committee-print/{congress}/{chamber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteePrintCongressChamberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteePrintCongressChamberQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-print'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteePrintCongressChamberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteePrintCongressChamberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-print'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteePrintCongressChamberJacketNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-print',
    '/committee-print/{congress}/{chamber}/{jacketNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCommitteePrintCongressChamberJacketNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteePrintCongressChamberJacketNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-print'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteePrintCongressChamberJacketNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteePrintCongressChamberJacketNumberQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-print'](toValue(params))(toValue(params2))(
          toValue(params3),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteePrintCongressChamberJacketNumberTextQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-print',
    '/committee-print/{congress}/{chamber}/{jacketNumber}/text',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCommitteePrintCongressChamberJacketNumberTextQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-print']>>>['text']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteePrintCongressChamberJacketNumberTextQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-print'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-print']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-print']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-print']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client)['committee-print']>>
                >['text']['get']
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
                  ReturnType<ReturnType<(typeof client)['committee-print']>>
                >['text']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteePrintCongressChamberJacketNumberTextQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteePrintCongressChamberJacketNumberTextQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-print'](toValue(params))(toValue(params2))(
          toValue(params3),
        ).text.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getCommitteeMeetingQueryOptions(
  options?: Parameters<(typeof client)['committee-meeting']['get']>[0],
) {
  return {
    queryKey: getCommitteeMeetingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-meeting'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['committee-meeting']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeMeetingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['committee-meeting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommitteeMeetingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-meeting'].get({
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

export function getCommitteeMeetingCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['committee-meeting']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committee-meeting', '/committee-meeting/{congress}', toValue(params), keyArgs] as const
}

export function getCommitteeMeetingCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['committee-meeting']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeMeetingCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-meeting'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['committee-meeting']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeMeetingCongressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCommitteeMeetingCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-meeting'](toValue(params)).get({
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

export function getCommitteeMeetingCongressChamberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-meeting']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-meeting',
    '/committee-meeting/{congress}/{chamber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommitteeMeetingCongressChamberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-meeting']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommitteeMeetingCongressChamberQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-meeting'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-meeting']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeMeetingCongressChamberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeMeetingCongressChamberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-meeting'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommitteeMeetingCongressChamberEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-meeting']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'committee-meeting',
    '/committee-meeting/{congress}/{chamber}/{eventId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCommitteeMeetingCongressChamberEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-meeting']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommitteeMeetingCongressChamberEventIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['committee-meeting'](toValue(params))(toValue(params2))(
        toValue(params3),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['committee-meeting']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['committee-meeting']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client)['committee-meeting']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommitteeMeetingCongressChamberEventIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommitteeMeetingCongressChamberEventIdQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['committee-meeting'](toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHearingQueryKey(options?: Parameters<typeof client.hearing.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hearing', '/hearing', keyArgs] as const
}

export function getHearingQueryOptions(options?: Parameters<typeof client.hearing.get>[0]) {
  return {
    queryKey: getHearingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hearing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHearing<
  TData = Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hearing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hearing.get>>, { error: null }>['data'],
          ReturnType<typeof getHearingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hearing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHearingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hearing.get({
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

export function getHearingCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  options?: Parameters<ReturnType<typeof client.hearing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hearing', '/hearing/{congress}', toValue(params), keyArgs] as const
}

export function getHearingCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  options?: Parameters<ReturnType<typeof client.hearing>['get']>[0],
) {
  return {
    queryKey: computed(() => getHearingCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hearing(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHearingCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hearing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHearingCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hearing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHearingCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hearing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHearingCongressChamberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hearing>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.hearing>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hearing',
    '/hearing/{congress}/{chamber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHearingCongressChamberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hearing>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.hearing>>['get']>[0],
) {
  return {
    queryKey: computed(() => getHearingCongressChamberQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hearing(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hearing>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.hearing>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHearingCongressChamberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHearingCongressChamberQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hearing(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHearingCongressChamberJacketNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hearing>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hearing',
    '/hearing/{congress}/{chamber}/{jacketNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHearingCongressChamberJacketNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hearing>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getHearingCongressChamberJacketNumberQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hearing(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.hearing>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.hearing>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.hearing>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.hearing>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHearingCongressChamberJacketNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHearingCongressChamberJacketNumberQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hearing(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getCongressionalRecordQueryOptions(
  options?: Parameters<(typeof client)['congressional-record']['get']>[0],
) {
  return {
    queryKey: getCongressionalRecordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['congressional-record'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['congressional-record']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCongressionalRecordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCongressionalRecordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['congressional-record'].get({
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

export function getDailyCongressionalRecordQueryKey(
  options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['daily-congressional-record', '/daily-congressional-record', keyArgs] as const
}

export function getDailyCongressionalRecordQueryOptions(
  options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0],
) {
  return {
    queryKey: getDailyCongressionalRecordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['daily-congressional-record'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['daily-congressional-record']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDailyCongressionalRecordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['daily-congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDailyCongressionalRecordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['daily-congressional-record'].get({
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

export function getDailyCongressionalRecordVolumeNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['daily-congressional-record']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'daily-congressional-record',
    '/daily-congressional-record/{volumeNumber}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDailyCongressionalRecordVolumeNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['daily-congressional-record']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDailyCongressionalRecordVolumeNumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['daily-congressional-record'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['daily-congressional-record']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDailyCongressionalRecordVolumeNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDailyCongressionalRecordVolumeNumberQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['daily-congressional-record'](toValue(params)).get({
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

export function getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'daily-congressional-record',
    '/daily-congressional-record/{volumeNumber}/{issueNumber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['daily-congressional-record'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDailyCongressionalRecordVolumeNumberIssueNumberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['daily-congressional-record'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'daily-congressional-record',
    '/daily-congressional-record/{volumeNumber}/{issueNumber}/articles',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['daily-congressional-record']>>['articles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['daily-congressional-record'](toValue(params))(
        toValue(params2),
      ).articles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['daily-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['daily-congressional-record']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDailyCongressionalRecordVolumeNumberIssueNumberArticlesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['daily-congressional-record'](toValue(params))(
          toValue(params2),
        ).articles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getBoundCongressionalRecordQueryOptions(
  options?: Parameters<(typeof client)['bound-congressional-record']['get']>[0],
) {
  return {
    queryKey: getBoundCongressionalRecordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bound-congressional-record'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['bound-congressional-record']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoundCongressionalRecordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bound-congressional-record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBoundCongressionalRecordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bound-congressional-record'].get({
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

export function getBoundCongressionalRecordYearQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['bound-congressional-record']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bound-congressional-record',
    '/bound-congressional-record/{year}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBoundCongressionalRecordYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['bound-congressional-record']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBoundCongressionalRecordYearQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bound-congressional-record'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBoundCongressionalRecordYearQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBoundCongressionalRecordYearQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bound-congressional-record'](toValue(params)).get({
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

export function getBoundCongressionalRecordYearMonthQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bound-congressional-record',
    '/bound-congressional-record/{year}/{month}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBoundCongressionalRecordYearMonthQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBoundCongressionalRecordYearMonthQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bound-congressional-record'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBoundCongressionalRecordYearMonthQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoundCongressionalRecordYearMonthQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bound-congressional-record'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBoundCongressionalRecordYearMonthDayQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bound-congressional-record',
    '/bound-congressional-record/{year}/{month}/{day}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBoundCongressionalRecordYearMonthDayQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBoundCongressionalRecordYearMonthDayQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['bound-congressional-record'](toValue(params))(
        toValue(params2),
      )(toValue(params3)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['bound-congressional-record']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['bound-congressional-record']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['bound-congressional-record']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBoundCongressionalRecordYearMonthDayQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBoundCongressionalRecordYearMonthDayQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['bound-congressional-record'](toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getHouseCommunicationQueryOptions(
  options?: Parameters<(typeof client)['house-communication']['get']>[0],
) {
  return {
    queryKey: getHouseCommunicationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-communication'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['house-communication']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseCommunicationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-communication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHouseCommunicationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-communication'].get({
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

export function getHouseCommunicationCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['house-communication']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-communication',
    '/house-communication/{congress}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getHouseCommunicationCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['house-communication']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHouseCommunicationCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-communication'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['house-communication']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseCommunicationCongressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHouseCommunicationCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-communication'](toValue(params)).get({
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

export function getHouseCommunicationCongressCommunicationTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-communication']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-communication',
    '/house-communication/{congress}/{communicationType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getHouseCommunicationCongressCommunicationTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-communication']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getHouseCommunicationCongressCommunicationTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-communication'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-communication']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseCommunicationCongressCommunicationTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHouseCommunicationCongressCommunicationTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-communication'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-communication']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-communication',
    '/house-communication/{congress}/{communicationType}/{communicationNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-communication']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-communication'](toValue(params))(
        toValue(params2),
      )(toValue(params3)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['house-communication']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['house-communication']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client)['house-communication']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHouseCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-communication'](toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getHouseRequirementQueryOptions(
  options?: Parameters<(typeof client)['house-requirement']['get']>[0],
) {
  return {
    queryKey: getHouseRequirementQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-requirement'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['house-requirement']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseRequirementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['house-requirement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHouseRequirementQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-requirement'].get({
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

export function getHouseRequirementRequirementNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-requirement']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['house-requirement']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-requirement',
    '/house-requirement/{requirementNumber}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getHouseRequirementRequirementNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-requirement']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['house-requirement']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHouseRequirementRequirementNumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-requirement'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-requirement']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['house-requirement']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseRequirementRequirementNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHouseRequirementRequirementNumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-requirement'](toValue(params)).get({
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

export function getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-requirement']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'house-requirement',
    '/house-requirement/{requirementNumber}/matching-communications',
    toValue(params),
    keyArgs,
  ] as const
}

export function getHouseRequirementRequirementNumberMatchingCommunicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-requirement']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['house-requirement'](toValue(params))[
        'matching-communications'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['house-requirement']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['house-requirement']>['matching-communications']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHouseRequirementRequirementNumberMatchingCommunicationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['house-requirement'](toValue(params))[
          'matching-communications'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getSenateCommunicationQueryOptions(
  options?: Parameters<(typeof client)['senate-communication']['get']>[0],
) {
  return {
    queryKey: getSenateCommunicationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['senate-communication'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['senate-communication']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSenateCommunicationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['senate-communication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSenateCommunicationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['senate-communication'].get({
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

export function getSenateCommunicationCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['senate-communication']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'senate-communication',
    '/senate-communication/{congress}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSenateCommunicationCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['senate-communication']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSenateCommunicationCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['senate-communication'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['senate-communication']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSenateCommunicationCongressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSenateCommunicationCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['senate-communication'](toValue(params)).get({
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

export function getSenateCommunicationCongressCommunicationTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['senate-communication']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'senate-communication',
    '/senate-communication/{congress}/{communicationType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSenateCommunicationCongressCommunicationTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['senate-communication']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSenateCommunicationCongressCommunicationTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['senate-communication'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['senate-communication']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSenateCommunicationCongressCommunicationTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSenateCommunicationCongressCommunicationTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['senate-communication'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['senate-communication']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'senate-communication',
    '/senate-communication/{congress}/{communicationType}/{communicationNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['senate-communication']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['senate-communication'](toValue(params))(
        toValue(params2),
      )(toValue(params3)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['senate-communication']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['senate-communication']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['senate-communication']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<(typeof client)['senate-communication']>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSenateCommunicationCongressCommunicationTypeCommunicationNumberQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['senate-communication'](toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNominationQueryKey(options?: Parameters<typeof client.nomination.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nomination', '/nomination', keyArgs] as const
}

export function getNominationQueryOptions(options?: Parameters<typeof client.nomination.get>[0]) {
  return {
    queryKey: getNominationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nomination.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNomination<
  TData = Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nomination.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nomination.get>>, { error: null }>['data'],
          ReturnType<typeof getNominationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nomination.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNominationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nomination.get({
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

export function getNominationCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  options?: Parameters<ReturnType<typeof client.nomination>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nomination', '/nomination/{congress}', toValue(params), keyArgs] as const
}

export function getNominationCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  options?: Parameters<ReturnType<typeof client.nomination>['get']>[0],
) {
  return {
    queryKey: computed(() => getNominationCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nomination(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNominationCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nomination>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNominationCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nomination>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNominationCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nomination(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNominationCongressNominationNumberQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nomination(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNominationCongressNominationNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNominationCongressNominationNumberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nomination(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberOrdinalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/{ordinal}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberOrdinalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNominationCongressNominationNumberOrdinalQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nomination(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.nomination>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.nomination>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNominationCongressNominationNumberOrdinalQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNominationCongressNominationNumberOrdinalQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nomination(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/actions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNominationCongressNominationNumberActionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nomination(toValue(params))(toValue(params2))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.nomination>>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNominationCongressNominationNumberActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNominationCongressNominationNumberActionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nomination(toValue(params))(toValue(params2))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberCommitteesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/committees',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberCommitteesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNominationCongressNominationNumberCommitteesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nomination(toValue(params))(toValue(params2))
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nomination>>['committees']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNominationCongressNominationNumberCommitteesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNominationCongressNominationNumberCommitteesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nomination(toValue(params))(toValue(params2))
          .committees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNominationCongressNominationNumberHearingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'nomination',
    '/nomination/{congress}/{nominationNumber}/hearings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNominationCongressNominationNumberHearingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNominationCongressNominationNumberHearingsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nomination(toValue(params))(toValue(params2))
        .hearings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.nomination>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.nomination>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.nomination>>['hearings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNominationCongressNominationNumberHearingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNominationCongressNominationNumberHearingsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nomination(toValue(params))(toValue(params2))
          .hearings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrsreportQueryKey(options?: Parameters<typeof client.crsreport.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crsreport', '/crsreport', keyArgs] as const
}

export function getCrsreportQueryOptions(options?: Parameters<typeof client.crsreport.get>[0]) {
  return {
    queryKey: getCrsreportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crsreport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrsreport<
  TData = Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsreport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crsreport.get>>, { error: null }>['data'],
          ReturnType<typeof getCrsreportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crsreport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrsreportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crsreport.get({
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

export function getCrsreportReportNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crsreport>[0]>,
  options?: Parameters<ReturnType<typeof client.crsreport>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crsreport', '/crsreport/{reportNumber}', toValue(params), keyArgs] as const
}

export function getCrsreportReportNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crsreport>[0]>,
  options?: Parameters<ReturnType<typeof client.crsreport>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrsreportReportNumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .crsreport(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrsreportReportNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crsreport>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crsreport>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrsreportReportNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCrsreportReportNumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .crsreport(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTreatyQueryKey(options?: Parameters<typeof client.treaty.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['treaty', '/treaty', keyArgs] as const
}

export function getTreatyQueryOptions(options?: Parameters<typeof client.treaty.get>[0]) {
  return {
    queryKey: getTreatyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.treaty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTreaty<
  TData = Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.treaty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.treaty.get>>, { error: null }>['data'],
          ReturnType<typeof getTreatyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.treaty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTreatyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.treaty.get({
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

export function getTreatyCongressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  options?: Parameters<ReturnType<typeof client.treaty>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['treaty', '/treaty/{congress}', toValue(params), keyArgs] as const
}

export function getTreatyCongressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  options?: Parameters<ReturnType<typeof client.treaty>['get']>[0],
) {
  return {
    queryKey: computed(() => getTreatyCongressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .treaty(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTreatyCongress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.treaty>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTreatyCongressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.treaty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTreatyCongressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .treaty(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTreatyCongressTreatyNumberQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .treaty(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTreatyCongressTreatyNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTreatyCongressTreatyNumberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .treaty(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberTreatySuffixQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/{treatySuffix}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberTreatySuffixQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTreatyCongressTreatyNumberTreatySuffixQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .treaty(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTreatyCongressTreatyNumberTreatySuffixQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .treaty(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/actions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTreatyCongressTreatyNumberActionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .treaty(toValue(params))(toValue(params2))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTreatyCongressTreatyNumberActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTreatyCongressTreatyNumberActionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .treaty(toValue(params))(toValue(params2))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/{treatySuffix}/actions',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberTreatySuffixActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .treaty(toValue(params))(toValue(params2))(toValue(params3))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.treaty>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.treaty>>>['actions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTreatyCongressTreatyNumberTreatySuffixActionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .treaty(toValue(params))(toValue(params2))(toValue(params3))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTreatyCongressTreatyNumberCommitteesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'treaty',
    '/treaty/{congress}/{treatyNumber}/committees',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTreatyCongressTreatyNumberCommitteesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTreatyCongressTreatyNumberCommitteesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .treaty(toValue(params))(toValue(params2))
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.treaty>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.treaty>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.treaty>>['committees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTreatyCongressTreatyNumberCommitteesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTreatyCongressTreatyNumberCommitteesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .treaty(toValue(params))(toValue(params2))
          .committees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
