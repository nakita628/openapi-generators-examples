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

export function getAttorneyKey() {
  return ['attorney'] as const
}

export function getBillingCycleUsageKey() {
  return ['billingCycleUsage'] as const
}

export function getBillingCyclesKey() {
  return ['billingCycles'] as const
}

export function getCallbacksKey() {
  return ['callbacks'] as const
}

export function getCaseKey() {
  return ['case'] as const
}

export function getCaseCountAnalyticsByAreaOfLawKey() {
  return ['caseCountAnalyticsByAreaOfLaw'] as const
}

export function getCaseCountAnalyticsByCaseClassKey() {
  return ['caseCountAnalyticsByCaseClass'] as const
}

export function getCaseCountAnalyticsByCaseFiledDateKey() {
  return ['caseCountAnalyticsByCaseFiledDate'] as const
}

export function getCaseCountAnalyticsByCaseTypeKey() {
  return ['caseCountAnalyticsByCaseType'] as const
}

export function getCaseCountAnalyticsByCaseTypeGroupKey() {
  return ['caseCountAnalyticsByCaseTypeGroup'] as const
}

export function getCaseCountAnalyticsByCourtKey() {
  return ['caseCountAnalyticsByCourt'] as const
}

export function getCaseCountAnalyticsByCourtLocationKey() {
  return ['caseCountAnalyticsByCourtLocation'] as const
}

export function getCaseCountAnalyticsByCourtSystemKey() {
  return ['caseCountAnalyticsByCourtSystem'] as const
}

export function getCaseCountAnalyticsByCourtTypeKey() {
  return ['caseCountAnalyticsByCourtType'] as const
}

export function getCaseCountAnalyticsByJurisdictionGeoKey() {
  return ['caseCountAnalyticsByJurisdictionGeo'] as const
}

export function getCaseCountAnalyticsByNormAttorneyKey() {
  return ['caseCountAnalyticsByNormAttorney'] as const
}

export function getCaseCountAnalyticsByNormJudgeKey() {
  return ['caseCountAnalyticsByNormJudge'] as const
}

export function getCaseCountAnalyticsByNormLawFirmKey() {
  return ['caseCountAnalyticsByNormLawFirm'] as const
}

export function getCaseCountAnalyticsByNormPartyKey() {
  return ['caseCountAnalyticsByNormParty'] as const
}

export function getCaseCountAnalyticsByPartyRoleKey() {
  return ['caseCountAnalyticsByPartyRole'] as const
}

export function getCaseCountAnalyticsByPartyRoleGroupKey() {
  return ['caseCountAnalyticsByPartyRoleGroup'] as const
}

export function getCaseDocumentKey() {
  return ['caseDocument'] as const
}

export function getCaseDocumentDownloadKey() {
  return ['caseDocumentDownload'] as const
}

export function getCaseDocumentOrderKey() {
  return ['caseDocumentOrder'] as const
}

export function getCaseExportKey() {
  return ['caseExport'] as const
}

export function getCaseSearchKey() {
  return ['caseSearch'] as const
}

export function getCaseTrackKey() {
  return ['caseTrack'] as const
}

export function getCaseTracksKey() {
  return ['caseTracks'] as const
}

export function getCaseUpdateKey() {
  return ['caseUpdate'] as const
}

export function getCaseUpdatesKey() {
  return ['caseUpdates'] as const
}

export function getCourtCoverageKey() {
  return ['courtCoverage'] as const
}

export function getDailyUsageKey() {
  return ['dailyUsage'] as const
}

export function getGenerateNewTokenKey() {
  return ['generateNewToken'] as const
}

export function getInvalidateAllTokensKey() {
  return ['invalidateAllTokens'] as const
}

export function getInvalidateTokenKey() {
  return ['invalidateToken'] as const
}

export function getJudgeKey() {
  return ['judge'] as const
}

export function getListAllTokenIdsKey() {
  return ['listAllTokenIds'] as const
}

export function getMasterDataKey() {
  return ['masterData'] as const
}

export function getNormAttorneyKey() {
  return ['normAttorney'] as const
}

export function getNormAttorneySearchKey() {
  return ['normAttorneySearch'] as const
}

export function getNormJudgeKey() {
  return ['normJudge'] as const
}

export function getNormJudgeSearchKey() {
  return ['normJudgeSearch'] as const
}

export function getNormLawFirmKey() {
  return ['normLawFirm'] as const
}

export function getNormLawFirmSearchKey() {
  return ['normLawFirmSearch'] as const
}

export function getNormPartyKey() {
  return ['normParty'] as const
}

export function getNormPartySearchKey() {
  return ['normPartySearch'] as const
}

export function getPacerKey() {
  return ['pacer'] as const
}

export function getPacerCaseLocatorKey() {
  return ['pacerCaseLocator'] as const
}

export function getPacerCredentialKey() {
  return ['pacerCredential'] as const
}

export function getPartyKey() {
  return ['party'] as const
}

export function getAttorneyAttorneyIdQueryKey(params: Parameters<typeof client.attorney>[0]) {
  return ['attorney', '/attorney/{attorneyId}', params] as const
}

export function getAttorneyAttorneyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: Parameters<ReturnType<typeof client.attorney>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttorneyAttorneyIdQueryKey>
  >({
    queryKey: getAttorneyAttorneyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .attorney(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttorneyAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttorneyAttorneyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAttorneyAttorneyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAttorneyAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttorneyAttorneyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAttorneyAttorneyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAttorneyAttorneyIdAssociatedPartiesQueryKey(
  params: Parameters<typeof client.attorney>[0],
  options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attorney', '/attorney/{attorneyId}/associatedParties', params, keyArgs] as const
}

export function getAttorneyAttorneyIdAssociatedPartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttorneyAttorneyIdAssociatedPartiesQueryKey>
  >({
    queryKey: getAttorneyAttorneyIdAssociatedPartiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .attorney(params)
        .associatedParties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAttorneyAttorneyIdAssociatedParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttorneyAttorneyIdAssociatedPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAttorneyAttorneyIdAssociatedPartiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAttorneyAttorneyIdAssociatedParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttorneyAttorneyIdAssociatedPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAttorneyAttorneyIdAssociatedPartiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillingCycleUsageBillingCycleQueryKey(
  params: Parameters<typeof client.billingCycleUsage>[0],
) {
  return ['billingCycleUsage', '/billingCycleUsage/{billingCycle}', params] as const
}

export function getBillingCycleUsageBillingCycleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billingCycleUsage>[0],
  options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingCycleUsageBillingCycleQueryKey>
  >({
    queryKey: getBillingCycleUsageBillingCycleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .billingCycleUsage(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillingCycleUsageBillingCycle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billingCycleUsage>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCycleUsageBillingCycleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingCycleUsageBillingCycleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingCycleUsageBillingCycle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billingCycleUsage>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCycleUsageBillingCycleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingCycleUsageBillingCycleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillingCyclesQueryKey() {
  return ['billingCycles', '/billingCycles'] as const
}

export function getBillingCyclesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(options?: Parameters<typeof client.billingCycles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingCyclesQueryKey>
  >({
    queryKey: getBillingCyclesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billingCycles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingCycles<
  TData = Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCyclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billingCycles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingCyclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingCycles<
  TData = Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingCyclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billingCycles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingCyclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCallbacksQueryKey(options?: Parameters<typeof client.callbacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['callbacks', '/callbacks', keyArgs] as const
}

export function getCallbacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(options?: Parameters<typeof client.callbacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallbacksQueryKey>
  >({
    queryKey: getCallbacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.callbacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCallbacks<
  TData = Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallbacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallbacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallbacks<
  TData = Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallbacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallbacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseCaseIdQueryKey(params: Parameters<typeof client.case>[0]) {
  return ['case', '/case/{caseId}', params] as const
}

export function getCaseCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdQueryKey>
  >({
    queryKey: getCaseCaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseCaseIdAttorneysQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/attorneys', params, keyArgs] as const
}

export function getCaseCaseIdAttorneysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdAttorneysQueryKey>
  >({
    queryKey: getCaseCaseIdAttorneysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .attorneys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseCaseIdAttorneysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseCaseIdAttorneysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCaseIdDocketEntriesQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries', params, keyArgs] as const
}

export function getCaseCaseIdDocketEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdDocketEntriesQueryKey>
  >({
    queryKey: getCaseCaseIdDocketEntriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .docketEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdDocketEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocketEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseCaseIdDocketEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdDocketEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocketEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseCaseIdDocketEntriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey(
  params: Parameters<typeof client.case>[0],
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries/primaryDocuments', params, keyArgs] as const
}

export function getCaseCaseIdDocketEntriesPrimaryDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey>
  >({
    queryKey: getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .docketEntries.primaryDocuments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdDocketEntriesPrimaryDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCaseIdDocketEntriesPrimaryDocumentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdDocketEntriesPrimaryDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCaseIdDocketEntriesPrimaryDocumentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey(
  params: Parameters<typeof client.case>[0],
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries/secondaryDocuments', params, keyArgs] as const
}

export function getCaseCaseIdDocketEntriesSecondaryDocumentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey>
  >({
    queryKey: getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .docketEntries.secondaryDocuments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdDocketEntriesSecondaryDocuments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCaseIdDocketEntriesSecondaryDocumentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdDocketEntriesSecondaryDocuments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCaseIdDocketEntriesSecondaryDocumentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCaseIdDocumentsQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/documents', params, keyArgs] as const
}

export function getCaseCaseIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdDocumentsQueryKey>
  >({
    queryKey: getCaseCaseIdDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseCaseIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseCaseIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCaseIdHearingsQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/hearings', params, keyArgs] as const
}

export function getCaseCaseIdHearingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdHearingsQueryKey>
  >({
    queryKey: getCaseCaseIdHearingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .hearings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdHearings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdHearingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseCaseIdHearingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdHearings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdHearingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseCaseIdHearingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseCaseIdJudgesQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/judges', params, keyArgs] as const
}

export function getCaseCaseIdJudgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdJudgesQueryKey>
  >({
    queryKey: getCaseCaseIdJudgesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .judges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseCaseIdJudgesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseCaseIdJudgesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseCaseIdPartiesQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/parties', params, keyArgs] as const
}

export function getCaseCaseIdPartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdPartiesQueryKey>
  >({
    queryKey: getCaseCaseIdPartiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .parties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseCaseIdPartiesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseCaseIdPartiesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseCaseIdRelatedCasesQueryKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/relatedCases', params, keyArgs] as const
}

export function getCaseCaseIdRelatedCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCaseIdRelatedCasesQueryKey>
  >({
    queryKey: getCaseCaseIdRelatedCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .case(params)
        .relatedCases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCaseIdRelatedCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdRelatedCasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseCaseIdRelatedCasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCaseIdRelatedCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCaseIdRelatedCasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseCaseIdRelatedCasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByAreaOfLawQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByAreaOfLaw', '/caseCountAnalyticsByAreaOfLaw', keyArgs] as const
}

export function getCaseCountAnalyticsByAreaOfLawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByAreaOfLawQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByAreaOfLawQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByAreaOfLaw.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByAreaOfLaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByAreaOfLawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByAreaOfLawQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByAreaOfLaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByAreaOfLawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByAreaOfLawQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCaseClassQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCaseClass', '/caseCountAnalyticsByCaseClass', keyArgs] as const
}

export function getCaseCountAnalyticsByCaseClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCaseClassQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCaseClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCaseClass.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCaseClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCaseClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCaseClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCaseClassQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCaseFiledDateQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByCaseFiledDate',
    '/caseCountAnalyticsByCaseFiledDate',
    keyArgs,
  ] as const
}

export function getCaseCountAnalyticsByCaseFiledDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCaseFiledDateQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCaseFiledDateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCaseFiledDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCaseFiledDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseFiledDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCaseFiledDateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCaseFiledDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseFiledDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCaseFiledDateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCaseTypeQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCaseType', '/caseCountAnalyticsByCaseType', keyArgs] as const
}

export function getCaseCountAnalyticsByCaseTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCaseTypeQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCaseTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCaseType.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCaseType<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCaseTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCaseType<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCaseTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCaseTypeGroupQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByCaseTypeGroup',
    '/caseCountAnalyticsByCaseTypeGroup',
    keyArgs,
  ] as const
}

export function getCaseCountAnalyticsByCaseTypeGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCaseTypeGroupQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCaseTypeGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCaseTypeGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCaseTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseTypeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCaseTypeGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCaseTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCaseTypeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCaseTypeGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCourtQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourt', '/caseCountAnalyticsByCourt', keyArgs] as const
}

export function getCaseCountAnalyticsByCourtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>['error'], null>,
>(options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCourtQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCourtQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCourt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCourt<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCaseCountAnalyticsByCourtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCourt<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCaseCountAnalyticsByCourtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCourtLocationQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByCourtLocation',
    '/caseCountAnalyticsByCourtLocation',
    keyArgs,
  ] as const
}

export function getCaseCountAnalyticsByCourtLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCourtLocationQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCourtLocationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCourtLocation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCourtLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCourtLocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCourtLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCourtLocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCourtSystemQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourtSystem', '/caseCountAnalyticsByCourtSystem', keyArgs] as const
}

export function getCaseCountAnalyticsByCourtSystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCourtSystemQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCourtSystemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCourtSystem.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCourtSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCourtSystemQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCourtSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCourtSystemQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByCourtTypeQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourtType', '/caseCountAnalyticsByCourtType', keyArgs] as const
}

export function getCaseCountAnalyticsByCourtTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByCourtTypeQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByCourtTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByCourtType.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByCourtType<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByCourtTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByCourtType<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByCourtTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByCourtTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByJurisdictionGeoQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByJurisdictionGeo',
    '/caseCountAnalyticsByJurisdictionGeo',
    keyArgs,
  ] as const
}

export function getCaseCountAnalyticsByJurisdictionGeoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByJurisdictionGeoQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByJurisdictionGeoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByJurisdictionGeo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByJurisdictionGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByJurisdictionGeoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByJurisdictionGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByJurisdictionGeoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByNormAttorneyQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormAttorney', '/caseCountAnalyticsByNormAttorney', keyArgs] as const
}

export function getCaseCountAnalyticsByNormAttorneyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByNormAttorneyQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByNormAttorneyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByNormAttorney.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByNormAttorney<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormAttorneyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByNormAttorneyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByNormAttorney<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormAttorneyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByNormAttorneyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByNormJudgeQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormJudge', '/caseCountAnalyticsByNormJudge', keyArgs] as const
}

export function getCaseCountAnalyticsByNormJudgeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByNormJudgeQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByNormJudgeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByNormJudge.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByNormJudge<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormJudgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByNormJudgeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByNormJudge<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormJudgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByNormJudgeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByNormLawFirmQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormLawFirm', '/caseCountAnalyticsByNormLawFirm', keyArgs] as const
}

export function getCaseCountAnalyticsByNormLawFirmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByNormLawFirmQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByNormLawFirmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByNormLawFirm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByNormLawFirm<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormLawFirmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByNormLawFirmQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByNormLawFirm<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormLawFirmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByNormLawFirmQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByNormPartyQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormParty', '/caseCountAnalyticsByNormParty', keyArgs] as const
}

export function getCaseCountAnalyticsByNormPartyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByNormPartyQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByNormPartyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByNormParty.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByNormParty<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByNormPartyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByNormParty<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByNormPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByNormPartyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByPartyRoleQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByPartyRole', '/caseCountAnalyticsByPartyRole', keyArgs] as const
}

export function getCaseCountAnalyticsByPartyRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByPartyRoleQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByPartyRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByPartyRole.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByPartyRole<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByPartyRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByPartyRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByPartyRole<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByPartyRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByPartyRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseCountAnalyticsByPartyRoleGroupQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByPartyRoleGroup',
    '/caseCountAnalyticsByPartyRoleGroup',
    keyArgs,
  ] as const
}

export function getCaseCountAnalyticsByPartyRoleGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseCountAnalyticsByPartyRoleGroupQueryKey>
  >({
    queryKey: getCaseCountAnalyticsByPartyRoleGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseCountAnalyticsByPartyRoleGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseCountAnalyticsByPartyRoleGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByPartyRoleGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCaseCountAnalyticsByPartyRoleGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseCountAnalyticsByPartyRoleGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseCountAnalyticsByPartyRoleGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCaseCountAnalyticsByPartyRoleGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseDocumentCaseDocumentIdQueryKey(
  params: Parameters<typeof client.caseDocument>[0],
) {
  return ['caseDocument', '/caseDocument/{caseDocumentId}', params] as const
}

export function getCaseDocumentCaseDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocument>[0],
  options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseDocumentCaseDocumentIdQueryKey>
  >({
    queryKey: getCaseDocumentCaseDocumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .caseDocument(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseDocumentCaseDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocument>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentCaseDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseDocumentCaseDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseDocumentCaseDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocument>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentCaseDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseDocumentCaseDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseDocumentDownloadCaseDocumentIdQueryKey(
  params: Parameters<typeof client.caseDocumentDownload>[0],
  options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseDocumentDownload',
    '/caseDocumentDownload/{caseDocumentId}',
    params,
    keyArgs,
  ] as const
}

export function getCaseDocumentDownloadCaseDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentDownload>[0],
  options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseDocumentDownloadCaseDocumentIdQueryKey>
  >({
    queryKey: getCaseDocumentDownloadCaseDocumentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .caseDocumentDownload(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseDocumentDownloadCaseDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentDownload>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentDownloadCaseDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseDocumentDownloadCaseDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseDocumentDownloadCaseDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentDownload>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentDownloadCaseDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseDocumentDownloadCaseDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCaseDocumentOrderMutationKey() {
  return ['caseDocumentOrder', '/caseDocumentOrder', 'PUT'] as const
}

export function getPutCaseDocumentOrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.caseDocumentOrder.put>[0]
      options?: Parameters<typeof client.caseDocumentOrder.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCaseDocumentOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.caseDocumentOrder.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCaseDocumentOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.caseDocumentOrder.put>[0]
          options?: Parameters<typeof client.caseDocumentOrder.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCaseDocumentOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCaseDocumentOrderCallbacksQueryKey(
  options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseDocumentOrder', '/caseDocumentOrder/callbacks', keyArgs] as const
}

export function getCaseDocumentOrderCallbacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseDocumentOrderCallbacksQueryKey>
  >({
    queryKey: getCaseDocumentOrderCallbacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseDocumentOrder.callbacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseDocumentOrderCallbacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentOrderCallbacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseDocumentOrderCallbacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseDocumentOrderCallbacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentOrderCallbacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseDocumentOrderCallbacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
) {
  return [
    'caseDocumentOrder',
    '/caseDocumentOrder/callbacks/{caseDocumentOrderCallbackId}',
    params,
  ] as const
}

export function getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
  options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey>
  >({
    queryKey: getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseDocumentOrder
        .callbacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseExportCallbacksQueryKey(
  options?: Parameters<typeof client.caseExport.callbacks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseExport', '/caseExport/callbacks', keyArgs] as const
}

export function getCaseExportCallbacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>['error'], null>,
>(options?: Parameters<typeof client.caseExport.callbacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCaseExportCallbacksQueryKey>
  >({
    queryKey: getCaseExportCallbacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseExport.callbacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseExportCallbacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseExportCallbacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseExport.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseExportCallbacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseExportCallbacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseExportCallbacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseExport.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseExportCallbacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseExportCallbacksCaseExportCallbackIdQueryKey(
  params: Parameters<typeof client.caseExport.callbacks>[0],
) {
  return ['caseExport', '/caseExport/callbacks/{caseExportCallbackId}', params] as const
}

export function getCaseExportCallbacksCaseExportCallbackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseExport.callbacks>[0],
  options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseExportCallbacksCaseExportCallbackIdQueryKey>
  >({
    queryKey: getCaseExportCallbacksCaseExportCallbackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseExport
        .callbacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseExportCallbacksCaseExportCallbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseExport.callbacks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseExportCallbacksCaseExportCallbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseExportCallbacksCaseExportCallbackIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseExportCallbacksCaseExportCallbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseExport.callbacks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseExportCallbacksCaseExportCallbackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseExportCallbacksCaseExportCallbackIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCaseExportCaseIdQueryKey(params: Parameters<typeof client.caseExport>[0]) {
  return ['caseExport', '/caseExport/{caseId}', params] as const
}

export function getCaseExportCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseExport>[0],
  options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseExportCaseIdQueryKey>
  >({
    queryKey: getCaseExportCaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .caseExport(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseExportCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseExport>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseExportCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseExportCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseExportCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseExport>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseExportCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseExportCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseSearchQueryKey(options: Parameters<typeof client.caseSearch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseSearch', '/caseSearch', keyArgs] as const
}

export function getCaseSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(options: Parameters<typeof client.caseSearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCaseSearchQueryKey>
  >({
    queryKey: getCaseSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseSearch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCaseSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCaseSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCaseSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCaseSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseSearchCaseSearchIdQueryKey(
  params: Parameters<typeof client.caseSearch>[0],
  options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseSearch', '/caseSearch/{caseSearchId}', params, keyArgs] as const
}

export function getCaseSearchCaseSearchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseSearch>[0],
  options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseSearchCaseSearchIdQueryKey>
  >({
    queryKey: getCaseSearchCaseSearchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .caseSearch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseSearchCaseSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseSearch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseSearchCaseSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCaseSearchCaseSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCaseSearchCaseSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseSearch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseSearchCaseSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCaseSearchCaseSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCaseTrackMutationKey() {
  return ['caseTrack', '/caseTrack', 'PUT'] as const
}

export function getPutCaseTrackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.caseTrack.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.caseTrack.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.caseTrack.put>[0]
      options?: Parameters<typeof client.caseTrack.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCaseTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.caseTrack.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCaseTrack<
  TError = Exclude<Awaited<ReturnType<typeof client.caseTrack.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.caseTrack.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.caseTrack.put>[0]
          options?: Parameters<typeof client.caseTrack.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCaseTrackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCaseTrackCaseIdQueryKey(params: Parameters<typeof client.caseTrack>[0]) {
  return ['caseTrack', '/caseTrack/{caseId}', params] as const
}

export function getCaseTrackCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseTrackCaseIdQueryKey>
  >({
    queryKey: getCaseTrackCaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .caseTrack(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseTrackCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseTrackCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseTrackCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseTrackCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseTrackCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseTrackCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCaseTrackCaseIdMutationKey() {
  return ['caseTrack', '/caseTrack/{caseId}', 'DELETE'] as const
}

export function getDeleteCaseTrackCaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.caseTrack>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCaseTrackCaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.caseTrack(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCaseTrackCaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCaseTrackCaseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCaseTracksQueryKey(options?: Parameters<typeof client.caseTracks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseTracks', '/caseTracks', keyArgs] as const
}

export function getCaseTracksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(options?: Parameters<typeof client.caseTracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCaseTracksQueryKey>
  >({
    queryKey: getCaseTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseTracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseTracks<
  TData = Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCaseTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseTracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseTracksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseTracks<
  TData = Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCaseTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseTracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseTracksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCaseUpdateMutationKey() {
  return ['caseUpdate', '/caseUpdate', 'PUT'] as const
}

export function getPutCaseUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdate.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.caseUpdate.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.caseUpdate.put>[0]
      options?: Parameters<typeof client.caseUpdate.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCaseUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.caseUpdate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCaseUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdate.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.caseUpdate.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.caseUpdate.put>[0]
          options?: Parameters<typeof client.caseUpdate.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCaseUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCaseUpdateCaseIdQueryKey(params: Parameters<typeof client.caseUpdate>[0]) {
  return ['caseUpdate', '/caseUpdate/{caseId}', params] as const
}

export function getCaseUpdateCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseUpdate>[0],
  options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCaseUpdateCaseIdQueryKey>
  >({
    queryKey: getCaseUpdateCaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .caseUpdate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCaseUpdateCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseUpdate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseUpdateCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseUpdateCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseUpdateCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseUpdate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCaseUpdateCaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseUpdateCaseIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCaseUpdatesQueryKey(options?: Parameters<typeof client.caseUpdates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseUpdates', '/caseUpdates', keyArgs] as const
}

export function getCaseUpdatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(options?: Parameters<typeof client.caseUpdates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCaseUpdatesQueryKey>
  >({
    queryKey: getCaseUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.caseUpdates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCaseUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCaseUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseUpdates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCaseUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCaseUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCaseUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseUpdates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCaseUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCourtCoverageCourtIdQueryKey(
  params: Parameters<typeof client.courtCoverage>[0],
) {
  return ['courtCoverage', '/courtCoverage/{courtId}', params] as const
}

export function getCourtCoverageCourtIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courtCoverage>[0],
  options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCourtCoverageCourtIdQueryKey>
  >({
    queryKey: getCourtCoverageCourtIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .courtCoverage(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCourtCoverageCourtId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courtCoverage>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourtCoverageCourtIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCourtCoverageCourtIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCourtCoverageCourtId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courtCoverage>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourtCoverageCourtIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCourtCoverageCourtIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDailyUsageDateQueryKey(params: Parameters<typeof client.dailyUsage>[0]) {
  return ['dailyUsage', '/dailyUsage/{date}', params] as const
}

export function getDailyUsageDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dailyUsage>[0],
  options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDailyUsageDateQueryKey>
  >({
    queryKey: getDailyUsageDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dailyUsage(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDailyUsageDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dailyUsage>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyUsageDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDailyUsageDateQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDailyUsageDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dailyUsage>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDailyUsageDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDailyUsageDateQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGenerateNewTokenMutationKey() {
  return ['generateNewToken', '/generateNewToken', 'POST'] as const
}

export function getPostGenerateNewTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generateNewToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generateNewToken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generateNewToken.post>[0]
      options?: Parameters<typeof client.generateNewToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateNewTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generateNewToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenerateNewToken<
  TError = Exclude<Awaited<ReturnType<typeof client.generateNewToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.generateNewToken.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.generateNewToken.post>[0]
          options?: Parameters<typeof client.generateNewToken.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGenerateNewTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInvalidateAllTokensMutationKey() {
  return ['invalidateAllTokens', '/invalidateAllTokens', 'PUT'] as const
}

export function getPutInvalidateAllTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invalidateAllTokens.put>[0]
      options?: Parameters<typeof client.invalidateAllTokens.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvalidateAllTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invalidateAllTokens.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvalidateAllTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invalidateAllTokens.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invalidateAllTokens.put>[0]
          options?: Parameters<typeof client.invalidateAllTokens.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvalidateAllTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInvalidateTokenMutationKey() {
  return ['invalidateToken', '/invalidateToken', 'PUT'] as const
}

export function getPutInvalidateTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateToken.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invalidateToken.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invalidateToken.put>[0]
      options?: Parameters<typeof client.invalidateToken.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvalidateTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invalidateToken.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvalidateToken<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateToken.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invalidateToken.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invalidateToken.put>[0]
          options?: Parameters<typeof client.invalidateToken.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvalidateTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJudgeJudgeIdQueryKey(params: Parameters<typeof client.judge>[0]) {
  return ['judge', '/judge/{judgeId}', params] as const
}

export function getJudgeJudgeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.judge>[0],
  options?: Parameters<ReturnType<typeof client.judge>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJudgeJudgeIdQueryKey>
  >({
    queryKey: getJudgeJudgeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .judge(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJudgeJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.judge>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJudgeJudgeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.judge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJudgeJudgeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJudgeJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.judge>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJudgeJudgeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.judge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJudgeJudgeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutListAllTokenIdsMutationKey() {
  return ['listAllTokenIds', '/listAllTokenIds', 'PUT'] as const
}

export function getPutListAllTokenIdsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllTokenIds.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listAllTokenIds.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listAllTokenIds.put>[0]
      options?: Parameters<typeof client.listAllTokenIds.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListAllTokenIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listAllTokenIds.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListAllTokenIds<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllTokenIds.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.listAllTokenIds.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.listAllTokenIds.put>[0]
          options?: Parameters<typeof client.listAllTokenIds.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutListAllTokenIdsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMasterDataAreaOfLawQueryKey(
  options?: Parameters<typeof client.masterData.areaOfLaw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/areaOfLaw', keyArgs] as const
}

export function getMasterDataAreaOfLawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataAreaOfLawQueryKey>
  >({
    queryKey: getMasterDataAreaOfLawQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.areaOfLaw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataAreaOfLaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAreaOfLawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataAreaOfLawQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataAreaOfLaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAreaOfLawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataAreaOfLawQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataAreaOfLawAreaOfLawIdQueryKey(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
) {
  return ['masterData', '/masterData/areaOfLaw/{areaOfLawId}', params] as const
}

export function getMasterDataAreaOfLawAreaOfLawIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
  options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataAreaOfLawAreaOfLawIdQueryKey>
  >({
    queryKey: getMasterDataAreaOfLawAreaOfLawIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .areaOfLaw(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataAreaOfLawAreaOfLawId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAreaOfLawAreaOfLawIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataAreaOfLawAreaOfLawIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataAreaOfLawAreaOfLawId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAreaOfLawAreaOfLawIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataAreaOfLawAreaOfLawIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataAttorneyRepresentationTypeQueryKey(
  options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/attorneyRepresentationType', keyArgs] as const
}

export function getMasterDataAttorneyRepresentationTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataAttorneyRepresentationTypeQueryKey>
  >({
    queryKey: getMasterDataAttorneyRepresentationTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.attorneyRepresentationType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataAttorneyRepresentationType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAttorneyRepresentationTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataAttorneyRepresentationTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataAttorneyRepresentationType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAttorneyRepresentationTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataAttorneyRepresentationTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
) {
  return [
    'masterData',
    '/masterData/attorneyRepresentationType/{attorneyRepresentationTypeId}',
    params,
  ] as const
}

export function getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
  options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey>
  >({
    queryKey: getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .attorneyRepresentationType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataAttorneyTypeQueryKey(
  options?: Parameters<typeof client.masterData.attorneyType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/attorneyType', keyArgs] as const
}

export function getMasterDataAttorneyTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.attorneyType.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.attorneyType.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataAttorneyTypeQueryKey>
  >({
    queryKey: getMasterDataAttorneyTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.attorneyType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataAttorneyType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.attorneyType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAttorneyTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataAttorneyTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataAttorneyType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.attorneyType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAttorneyTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataAttorneyTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataAttorneyTypeAttorneyTypeIdQueryKey(
  params: Parameters<typeof client.masterData.attorneyType>[0],
) {
  return ['masterData', '/masterData/attorneyType/{attorneyTypeId}', params] as const
}

export function getMasterDataAttorneyTypeAttorneyTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyType>[0],
  options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataAttorneyTypeAttorneyTypeIdQueryKey>
  >({
    queryKey: getMasterDataAttorneyTypeAttorneyTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .attorneyType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataAttorneyTypeAttorneyTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAttorneyTypeAttorneyTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataAttorneyTypeAttorneyTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataAttorneyTypeAttorneyTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataAttorneyTypeAttorneyTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataAttorneyTypeAttorneyTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseClassQueryKey(
  options?: Parameters<typeof client.masterData.caseClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseClass', keyArgs] as const
}

export function getMasterDataCaseClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseClass.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.caseClass.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.caseClass.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseClassQueryKey>
  >({
    queryKey: getMasterDataCaseClassQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.caseClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseClass.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCaseClassQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseClass.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCaseClassQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCaseClassCaseClassIdQueryKey(
  params: Parameters<typeof client.masterData.caseClass>[0],
) {
  return ['masterData', '/masterData/caseClass/{caseClassId}', params] as const
}

export function getMasterDataCaseClassCaseClassIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseClass>[0],
  options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseClassCaseClassIdQueryKey>
  >({
    queryKey: getMasterDataCaseClassCaseClassIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .caseClass(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseClassCaseClassId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseClass>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseClassCaseClassIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseClassCaseClassIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseClassCaseClassId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseClass>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseClassCaseClassIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseClassCaseClassIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseRelationshipTypeQueryKey(
  options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseRelationshipType', keyArgs] as const
}

export function getMasterDataCaseRelationshipTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseRelationshipTypeQueryKey>
  >({
    queryKey: getMasterDataCaseRelationshipTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.caseRelationshipType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseRelationshipType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseRelationshipTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseRelationshipTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseRelationshipType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseRelationshipTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseRelationshipTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
) {
  return [
    'masterData',
    '/masterData/caseRelationshipType/{caseRelationshipTypeId}',
    params,
  ] as const
}

export function getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
  options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey>
  >({
    queryKey: getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .caseRelationshipType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseRelationshipTypeCaseRelationshipTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseRelationshipTypeCaseRelationshipTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseStatusQueryKey(
  options?: Parameters<typeof client.masterData.caseStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseStatus', keyArgs] as const
}

export function getMasterDataCaseStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.caseStatus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseStatusQueryKey>
  >({
    queryKey: getMasterDataCaseStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.caseStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCaseStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCaseStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCaseStatusCaseStatusIdQueryKey(
  params: Parameters<typeof client.masterData.caseStatus>[0],
) {
  return ['masterData', '/masterData/caseStatus/{caseStatusId}', params] as const
}

export function getMasterDataCaseStatusCaseStatusIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatus>[0],
  options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseStatusCaseStatusIdQueryKey>
  >({
    queryKey: getMasterDataCaseStatusCaseStatusIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .caseStatus(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseStatusCaseStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatus>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusCaseStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseStatusCaseStatusIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseStatusCaseStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatus>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusCaseStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseStatusCaseStatusIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseStatusGroupQueryKey(
  options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseStatusGroup', keyArgs] as const
}

export function getMasterDataCaseStatusGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseStatusGroupQueryKey>
  >({
    queryKey: getMasterDataCaseStatusGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.caseStatusGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseStatusGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCaseStatusGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseStatusGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCaseStatusGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
) {
  return ['masterData', '/masterData/caseStatusGroup/{caseStatusGroupId}', params] as const
}

export function getMasterDataCaseStatusGroupCaseStatusGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
  options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey>
  >({
    queryKey: getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .caseStatusGroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseStatusGroupCaseStatusGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseStatusGroupCaseStatusGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseStatusGroupCaseStatusGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseStatusGroupCaseStatusGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseTypeQueryKey(
  options?: Parameters<typeof client.masterData.caseType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseType', keyArgs] as const
}

export function getMasterDataCaseTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseType.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.caseType.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.caseType.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseTypeQueryKey>
  >({
    queryKey: getMasterDataCaseTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.caseType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCaseTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCaseTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCaseTypeCaseTypeIdQueryKey(
  params: Parameters<typeof client.masterData.caseType>[0],
) {
  return ['masterData', '/masterData/caseType/{caseTypeId}', params] as const
}

export function getMasterDataCaseTypeCaseTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseType>[0],
  options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseTypeCaseTypeIdQueryKey>
  >({
    queryKey: getMasterDataCaseTypeCaseTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .caseType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseTypeCaseTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeCaseTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseTypeCaseTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseTypeCaseTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeCaseTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseTypeCaseTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCaseTypeGroupQueryKey(
  options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseTypeGroup', keyArgs] as const
}

export function getMasterDataCaseTypeGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseTypeGroupQueryKey>
  >({
    queryKey: getMasterDataCaseTypeGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.caseTypeGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCaseTypeGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCaseTypeGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
) {
  return ['masterData', '/masterData/caseTypeGroup/{caseTypeGroupId}', params] as const
}

export function getMasterDataCaseTypeGroupCaseTypeGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
  options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey>
  >({
    queryKey: getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .caseTypeGroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCaseTypeGroupCaseTypeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCaseTypeGroupCaseTypeGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCaseTypeGroupCaseTypeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCaseTypeGroupCaseTypeGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCauseOfActionQueryKey(
  options?: Parameters<typeof client.masterData.causeOfAction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/causeOfAction', keyArgs] as const
}

export function getMasterDataCauseOfActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.causeOfAction.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCauseOfActionQueryKey>
  >({
    queryKey: getMasterDataCauseOfActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.causeOfAction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCauseOfAction<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfAction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCauseOfActionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCauseOfAction<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfAction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCauseOfActionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCauseOfActionCauseOfActionIdQueryKey(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
) {
  return ['masterData', '/masterData/causeOfAction/{causeOfActionId}', params] as const
}

export function getMasterDataCauseOfActionCauseOfActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
  options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCauseOfActionCauseOfActionIdQueryKey>
  >({
    queryKey: getMasterDataCauseOfActionCauseOfActionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .causeOfAction(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCauseOfActionCauseOfActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionCauseOfActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCauseOfActionCauseOfActionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCauseOfActionCauseOfActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionCauseOfActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCauseOfActionCauseOfActionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCauseOfActionAdditionalDataQueryKey(
  options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/causeOfActionAdditionalData', keyArgs] as const
}

export function getMasterDataCauseOfActionAdditionalDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCauseOfActionAdditionalDataQueryKey>
  >({
    queryKey: getMasterDataCauseOfActionAdditionalDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.causeOfActionAdditionalData.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCauseOfActionAdditionalData<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionAdditionalDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCauseOfActionAdditionalDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCauseOfActionAdditionalData<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionAdditionalDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCauseOfActionAdditionalDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
) {
  return [
    'masterData',
    '/masterData/causeOfActionAdditionalData/{causeOfActionAdditionalDataId}',
    params,
  ] as const
}

export function getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
  options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey>
  >({
    queryKey: getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .causeOfActionAdditionalData(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCauseOfActionGroupQueryKey(
  options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/causeOfActionGroup', keyArgs] as const
}

export function getMasterDataCauseOfActionGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCauseOfActionGroupQueryKey>
  >({
    queryKey: getMasterDataCauseOfActionGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.causeOfActionGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCauseOfActionGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCauseOfActionGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCauseOfActionGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCauseOfActionGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
) {
  return ['masterData', '/masterData/causeOfActionGroup/{causeOfActionGroupId}', params] as const
}

export function getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
  options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey>
  >({
    queryKey: getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .causeOfActionGroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCauseOfActionGroupCauseOfActionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCauseOfActionGroupCauseOfActionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataChargeQueryKey(
  options?: Parameters<typeof client.masterData.charge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/charge', keyArgs] as const
}

export function getMasterDataChargeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.charge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.charge.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.charge.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeQueryKey>
  >({
    queryKey: getMasterDataChargeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.charge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCharge<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.charge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.charge.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.charge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataChargeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCharge<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.charge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.charge.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.charge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataChargeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataChargeChargeIdQueryKey(
  params: Parameters<typeof client.masterData.charge>[0],
) {
  return ['masterData', '/masterData/charge/{chargeId}', params] as const
}

export function getMasterDataChargeChargeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.charge>[0],
  options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeChargeIdQueryKey>
  >({
    queryKey: getMasterDataChargeChargeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .charge(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeChargeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.charge>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeChargeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataChargeChargeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeChargeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.charge>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeChargeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataChargeChargeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataChargeAdditionalDataQueryKey(
  options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeAdditionalData', keyArgs] as const
}

export function getMasterDataChargeAdditionalDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeAdditionalDataQueryKey>
  >({
    queryKey: getMasterDataChargeAdditionalDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.chargeAdditionalData.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeAdditionalData<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeAdditionalDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataChargeAdditionalDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeAdditionalData<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeAdditionalDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataChargeAdditionalDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
) {
  return [
    'masterData',
    '/masterData/chargeAdditionalData/{chargeAdditionalDataId}',
    params,
  ] as const
}

export function getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
  options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey>
  >({
    queryKey: getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .chargeAdditionalData(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeAdditionalDataChargeAdditionalDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeAdditionalDataChargeAdditionalDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataChargeDegreeQueryKey(
  options?: Parameters<typeof client.masterData.chargeDegree.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeDegree', keyArgs] as const
}

export function getMasterDataChargeDegreeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.chargeDegree.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeDegreeQueryKey>
  >({
    queryKey: getMasterDataChargeDegreeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.chargeDegree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeDegree<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeDegreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeDegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataChargeDegreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeDegree<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeDegreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeDegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataChargeDegreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataChargeDegreeChargeDegreeIdQueryKey(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
) {
  return ['masterData', '/masterData/chargeDegree/{chargeDegreeId}', params] as const
}

export function getMasterDataChargeDegreeChargeDegreeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
  options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeDegreeChargeDegreeIdQueryKey>
  >({
    queryKey: getMasterDataChargeDegreeChargeDegreeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .chargeDegree(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeDegreeChargeDegreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeDegreeChargeDegreeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataChargeDegreeChargeDegreeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeDegreeChargeDegreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeDegreeChargeDegreeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataChargeDegreeChargeDegreeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataChargeGroupQueryKey(
  options?: Parameters<typeof client.masterData.chargeGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeGroup', keyArgs] as const
}

export function getMasterDataChargeGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.chargeGroup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeGroupQueryKey>
  >({
    queryKey: getMasterDataChargeGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.chargeGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataChargeGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataChargeGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataChargeGroupChargeGroupIdQueryKey(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
) {
  return ['masterData', '/masterData/chargeGroup/{chargeGroupId}', params] as const
}

export function getMasterDataChargeGroupChargeGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
  options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeGroupChargeGroupIdQueryKey>
  >({
    queryKey: getMasterDataChargeGroupChargeGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .chargeGroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeGroupChargeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeGroupChargeGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataChargeGroupChargeGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeGroupChargeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeGroupChargeGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataChargeGroupChargeGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataChargeSeverityQueryKey(
  options?: Parameters<typeof client.masterData.chargeSeverity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeSeverity', keyArgs] as const
}

export function getMasterDataChargeSeverityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeSeverityQueryKey>
  >({
    queryKey: getMasterDataChargeSeverityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.chargeSeverity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeSeverity<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeSeverityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataChargeSeverityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeSeverity<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeSeverityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataChargeSeverityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataChargeSeverityChargeSeverityIdQueryKey(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
) {
  return ['masterData', '/masterData/chargeSeverity/{chargeSeverityId}', params] as const
}

export function getMasterDataChargeSeverityChargeSeverityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
  options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataChargeSeverityChargeSeverityIdQueryKey>
  >({
    queryKey: getMasterDataChargeSeverityChargeSeverityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .chargeSeverity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataChargeSeverityChargeSeverityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeSeverityChargeSeverityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataChargeSeverityChargeSeverityIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataChargeSeverityChargeSeverityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataChargeSeverityChargeSeverityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataChargeSeverityChargeSeverityIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtQueryKey(
  options?: Parameters<typeof client.masterData.court.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court', keyArgs] as const
}

export function getMasterDataCourtQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.court.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtQueryKey>
  >({
    queryKey: getMasterDataCourtQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.court.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourt<
  TData = Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.court.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCourtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCourt<
  TData = Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.court.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCourtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdQueryKey(
  params: Parameters<typeof client.masterData.court>[0],
) {
  return ['masterData', '/masterData/court/{courtId}', params] as const
}

export function getMasterDataCourtCourtIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtCourtIdQueryKey>
  >({
    queryKey: getMasterDataCourtCourtIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .court(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtCourtId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtCourtIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtCourtId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtCourtIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdAppealCourtsQueryKey(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court/{courtId}/appealCourts', params, keyArgs] as const
}

export function getMasterDataCourtCourtIdAppealCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtCourtIdAppealCourtsQueryKey>
  >({
    queryKey: getMasterDataCourtCourtIdAppealCourtsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .court(params)
        .appealCourts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtCourtIdAppealCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdAppealCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtCourtIdAppealCourtsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtCourtIdAppealCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdAppealCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtCourtIdAppealCourtsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdCourtLocationsQueryKey(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court/{courtId}/courtLocations', params, keyArgs] as const
}

export function getMasterDataCourtCourtIdCourtLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtCourtIdCourtLocationsQueryKey>
  >({
    queryKey: getMasterDataCourtCourtIdCourtLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .court(params)
        .courtLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtCourtIdCourtLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdCourtLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtCourtIdCourtLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtCourtIdCourtLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdCourtLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtCourtIdCourtLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdJurisdictionGeoQueryKey(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court/{courtId}/jurisdictionGeo', params, keyArgs] as const
}

export function getMasterDataCourtCourtIdJurisdictionGeoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtCourtIdJurisdictionGeoQueryKey>
  >({
    queryKey: getMasterDataCourtCourtIdJurisdictionGeoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .court(params)
        .jurisdictionGeo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtCourtIdJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdJurisdictionGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtCourtIdJurisdictionGeoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtCourtIdJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtCourtIdJurisdictionGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtCourtIdJurisdictionGeoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtLocationQueryKey(
  options?: Parameters<typeof client.masterData.courtLocation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtLocation', keyArgs] as const
}

export function getMasterDataCourtLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtLocation.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.courtLocation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtLocationQueryKey>
  >({
    queryKey: getMasterDataCourtLocationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.courtLocation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtLocation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtLocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCourtLocationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtLocation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtLocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCourtLocationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCourtLocationCourtLocationIdQueryKey(
  params: Parameters<typeof client.masterData.courtLocation>[0],
) {
  return ['masterData', '/masterData/courtLocation/{courtLocationId}', params] as const
}

export function getMasterDataCourtLocationCourtLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtLocationCourtLocationIdQueryKey>
  >({
    queryKey: getMasterDataCourtLocationCourtLocationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .courtLocation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtLocationCourtLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtLocationCourtLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtLocationCourtLocationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtLocationCourtLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtLocationCourtLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtLocationCourtLocationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtLocationCourtLocationIdCourtsQueryKey(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/courtLocation/{courtLocationId}/courts',
    params,
    keyArgs,
  ] as const
}

export function getMasterDataCourtLocationCourtLocationIdCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtLocationCourtLocationIdCourtsQueryKey>
  >({
    queryKey: getMasterDataCourtLocationCourtLocationIdCourtsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .courtLocation(params)
        .courts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtLocationCourtLocationIdCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtLocationCourtLocationIdCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtLocationCourtLocationIdCourtsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtLocationCourtLocationIdCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtLocationCourtLocationIdCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtLocationCourtLocationIdCourtsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtServiceStatusQueryKey(
  options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtServiceStatus', keyArgs] as const
}

export function getMasterDataCourtServiceStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtServiceStatusQueryKey>
  >({
    queryKey: getMasterDataCourtServiceStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.courtServiceStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtServiceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtServiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtServiceStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtServiceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtServiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtServiceStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
) {
  return ['masterData', '/masterData/courtServiceStatus/{courtServiceStatusId}', params] as const
}

export function getMasterDataCourtServiceStatusCourtServiceStatusIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
  options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey>
  >({
    queryKey: getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .courtServiceStatus(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtServiceStatusCourtServiceStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtServiceStatusCourtServiceStatusIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtServiceStatusCourtServiceStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtServiceStatusCourtServiceStatusIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtSystemQueryKey(
  options?: Parameters<typeof client.masterData.courtSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtSystem', keyArgs] as const
}

export function getMasterDataCourtSystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.courtSystem.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtSystemQueryKey>
  >({
    queryKey: getMasterDataCourtSystemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.courtSystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCourtSystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCourtSystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCourtSystemCourtSystemIdQueryKey(
  params: Parameters<typeof client.masterData.courtSystem>[0],
) {
  return ['masterData', '/masterData/courtSystem/{courtSystemId}', params] as const
}

export function getMasterDataCourtSystemCourtSystemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtSystem>[0],
  options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtSystemCourtSystemIdQueryKey>
  >({
    queryKey: getMasterDataCourtSystemCourtSystemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .courtSystem(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtSystemCourtSystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtSystem>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtSystemCourtSystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtSystemCourtSystemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtSystemCourtSystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtSystem>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtSystemCourtSystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtSystemCourtSystemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataCourtTypeQueryKey(
  options?: Parameters<typeof client.masterData.courtType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtType', keyArgs] as const
}

export function getMasterDataCourtTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtType.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.courtType.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.courtType.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtTypeQueryKey>
  >({
    queryKey: getMasterDataCourtTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.courtType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataCourtTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.courtType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataCourtTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataCourtTypeCourtTypeIdQueryKey(
  params: Parameters<typeof client.masterData.courtType>[0],
) {
  return ['masterData', '/masterData/courtType/{courtTypeId}', params] as const
}

export function getMasterDataCourtTypeCourtTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtType>[0],
  options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataCourtTypeCourtTypeIdQueryKey>
  >({
    queryKey: getMasterDataCourtTypeCourtTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .courtType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataCourtTypeCourtTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtTypeCourtTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataCourtTypeCourtTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataCourtTypeCourtTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataCourtTypeCourtTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataCourtTypeCourtTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataJudgeTypeQueryKey(
  options?: Parameters<typeof client.masterData.judgeType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/judgeType', keyArgs] as const
}

export function getMasterDataJudgeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.judgeType.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.judgeType.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.judgeType.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataJudgeTypeQueryKey>
  >({
    queryKey: getMasterDataJudgeTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.judgeType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataJudgeType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.judgeType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJudgeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.judgeType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataJudgeTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataJudgeType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.judgeType.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJudgeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.judgeType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataJudgeTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataJudgeTypeJudgeTypeIdQueryKey(
  params: Parameters<typeof client.masterData.judgeType>[0],
) {
  return ['masterData', '/masterData/judgeType/{judgeTypeId}', params] as const
}

export function getMasterDataJudgeTypeJudgeTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.judgeType>[0],
  options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataJudgeTypeJudgeTypeIdQueryKey>
  >({
    queryKey: getMasterDataJudgeTypeJudgeTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .judgeType(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataJudgeTypeJudgeTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.judgeType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJudgeTypeJudgeTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataJudgeTypeJudgeTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataJudgeTypeJudgeTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.judgeType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJudgeTypeJudgeTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataJudgeTypeJudgeTypeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataJurisdictionGeoQueryKey(
  options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/jurisdictionGeo', keyArgs] as const
}

export function getMasterDataJurisdictionGeoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataJurisdictionGeoQueryKey>
  >({
    queryKey: getMasterDataJurisdictionGeoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.jurisdictionGeo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJurisdictionGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataJurisdictionGeoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJurisdictionGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataJurisdictionGeoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
) {
  return ['masterData', '/masterData/jurisdictionGeo/{jurisdictionGeoId}', params] as const
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey>
  >({
    queryKey: getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .jurisdictionGeo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataJurisdictionGeoJurisdictionGeoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataJurisdictionGeoJurisdictionGeoIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataJurisdictionGeoJurisdictionGeoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataJurisdictionGeoJurisdictionGeoIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/jurisdictionGeo/{jurisdictionGeoId}/courts',
    params,
    keyArgs,
  ] as const
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey>
  >({
    queryKey: getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .jurisdictionGeo(params)
        .courts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataJurisdictionGeoJurisdictionGeoIdCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataJurisdictionGeoJurisdictionGeoIdCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataPartyRoleQueryKey(
  options?: Parameters<typeof client.masterData.partyRole.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/partyRole', keyArgs] as const
}

export function getMasterDataPartyRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRole.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.partyRole.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.masterData.partyRole.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataPartyRoleQueryKey>
  >({
    queryKey: getMasterDataPartyRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.partyRole.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataPartyRole<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRole.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataPartyRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataPartyRole<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRole.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataPartyRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataPartyRolePartyRoleIdQueryKey(
  params: Parameters<typeof client.masterData.partyRole>[0],
) {
  return ['masterData', '/masterData/partyRole/{partyRoleId}', params] as const
}

export function getMasterDataPartyRolePartyRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRole>[0],
  options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataPartyRolePartyRoleIdQueryKey>
  >({
    queryKey: getMasterDataPartyRolePartyRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .partyRole(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataPartyRolePartyRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRole>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRolePartyRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataPartyRolePartyRoleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataPartyRolePartyRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRole>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRolePartyRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataPartyRolePartyRoleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMasterDataPartyRoleGroupQueryKey(
  options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/partyRoleGroup', keyArgs] as const
}

export function getMasterDataPartyRoleGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataPartyRoleGroupQueryKey>
  >({
    queryKey: getMasterDataPartyRoleGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData.partyRoleGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataPartyRoleGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRoleGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterDataPartyRoleGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMasterDataPartyRoleGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRoleGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterDataPartyRoleGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
) {
  return ['masterData', '/masterData/partyRoleGroup/{partyRoleGroupId}', params] as const
}

export function getMasterDataPartyRoleGroupPartyRoleGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
  options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey>
  >({
    queryKey: getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.masterData
        .partyRoleGroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMasterDataPartyRoleGroupPartyRoleGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMasterDataPartyRoleGroupPartyRoleGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMasterDataPartyRoleGroupPartyRoleGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMasterDataPartyRoleGroupPartyRoleGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdQueryKey(
  params: Parameters<typeof client.normAttorney>[0],
) {
  return ['normAttorney', '/normAttorney/{normAttorneyId}', params] as const
}

export function getNormAttorneyNormAttorneyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneyNormAttorneyIdQueryKey>
  >({
    queryKey: getNormAttorneyNormAttorneyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normAttorney(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneyNormAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormAttorneyNormAttorneyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormAttorneyNormAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormAttorneyNormAttorneyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/associatedNormJudges',
    params,
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey>
  >({
    queryKey: getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normAttorney(params)
        .associatedNormJudges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneyNormAttorneyIdAssociatedNormJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormAttorneyNormAttorneyIdAssociatedNormJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/associatedNormLawFirms',
    params,
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey>
  >({
    queryKey: getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normAttorney(params)
        .associatedNormLawFirms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneyNormAttorneyIdAssociatedNormLawFirms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormAttorneyNormAttorneyIdAssociatedNormLawFirms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/associatedNormParties',
    params,
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey>
  >({
    queryKey: getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normAttorney(params)
        .associatedNormParties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneyNormAttorneyIdAssociatedNormParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormAttorneyNormAttorneyIdAssociatedNormParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<
    ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/caseCountAnalyticsByOpposingNormAttorney',
    params,
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: Parameters<
    ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey>
  >({
    queryKey: getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normAttorney(params)
        .caseCountAnalyticsByOpposingNormAttorney.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.normAttorney
              >['caseCountAnalyticsByOpposingNormAttorney']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.normAttorney
              >['caseCountAnalyticsByOpposingNormAttorney']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormAttorneySearchQueryKey(
  options?: Parameters<typeof client.normAttorneySearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normAttorneySearch', '/normAttorneySearch', keyArgs] as const
}

export function getNormAttorneySearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normAttorneySearch.get>>['error'], null>,
>(options?: Parameters<typeof client.normAttorneySearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneySearchQueryKey>
  >({
    queryKey: getNormAttorneySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.normAttorneySearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normAttorneySearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normAttorneySearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNormAttorneySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNormAttorneySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normAttorneySearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normAttorneySearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNormAttorneySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNormAttorneySearchNormAttorneySearchIdQueryKey(
  params: Parameters<typeof client.normAttorneySearch>[0],
  options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorneySearch',
    '/normAttorneySearch/{normAttorneySearchId}',
    params,
    keyArgs,
  ] as const
}

export function getNormAttorneySearchNormAttorneySearchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorneySearch>[0],
  options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormAttorneySearchNormAttorneySearchIdQueryKey>
  >({
    queryKey: getNormAttorneySearchNormAttorneySearchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normAttorneySearch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormAttorneySearchNormAttorneySearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorneySearch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneySearchNormAttorneySearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormAttorneySearchNormAttorneySearchIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormAttorneySearchNormAttorneySearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorneySearch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormAttorneySearchNormAttorneySearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormAttorneySearchNormAttorneySearchIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormJudgeNormJudgeIdQueryKey(params: Parameters<typeof client.normJudge>[0]) {
  return ['normJudge', '/normJudge/{normJudgeId}', params] as const
}

export function getNormJudgeNormJudgeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normJudge>[0],
  options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormJudgeNormJudgeIdQueryKey>
  >({
    queryKey: getNormJudgeNormJudgeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normJudge(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormJudgeNormJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normJudge>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormJudgeNormJudgeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormJudgeNormJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normJudge>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormJudgeNormJudgeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudge', '/normJudge/{normJudgeId}/associatedNormAttorneys', params, keyArgs] as const
}

export function getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey>
  >({
    queryKey: getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normJudge(params)
        .associatedNormAttorneys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormJudgeNormJudgeIdAssociatedNormAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormJudgeNormJudgeIdAssociatedNormAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudge', '/normJudge/{normJudgeId}/associatedNormLawFirms', params, keyArgs] as const
}

export function getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey>
  >({
    queryKey: getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normJudge(params)
        .associatedNormLawFirms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormJudgeNormJudgeIdAssociatedNormLawFirms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormJudgeNormJudgeIdAssociatedNormLawFirms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudge', '/normJudge/{normJudgeId}/associatedNormParties', params, keyArgs] as const
}

export function getNormJudgeNormJudgeIdAssociatedNormPartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey>
  >({
    queryKey: getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normJudge(params)
        .associatedNormParties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormJudgeNormJudgeIdAssociatedNormParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormJudgeNormJudgeIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormJudgeNormJudgeIdAssociatedNormParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormJudgeNormJudgeIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormJudgeSearchQueryKey(
  options?: Parameters<typeof client.normJudgeSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudgeSearch', '/normJudgeSearch', keyArgs] as const
}

export function getNormJudgeSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(options?: Parameters<typeof client.normJudgeSearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNormJudgeSearchQueryKey>
  >({
    queryKey: getNormJudgeSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.normJudgeSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNormJudgeSearch<
  TData = Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normJudgeSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNormJudgeSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNormJudgeSearch<
  TData = Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normJudgeSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNormJudgeSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNormJudgeSearchNormJudgeSearchIdQueryKey(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudgeSearch', '/normJudgeSearch/{normJudgeSearchId}', params, keyArgs] as const
}

export function getNormJudgeSearchNormJudgeSearchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormJudgeSearchNormJudgeSearchIdQueryKey>
  >({
    queryKey: getNormJudgeSearchNormJudgeSearchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normJudgeSearch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormJudgeSearchNormJudgeSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeSearchNormJudgeSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormJudgeSearchNormJudgeSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormJudgeSearchNormJudgeSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormJudgeSearchNormJudgeSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormJudgeSearchNormJudgeSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdQueryKey(
  params: Parameters<typeof client.normLawFirm>[0],
) {
  return ['normLawFirm', '/normLawFirm/{normLawFirmId}', params] as const
}

export function getNormLawFirmNormLawFirmIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmNormLawFirmIdQueryKey>
  >({
    queryKey: getNormLawFirmNormLawFirmIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normLawFirm(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmNormLawFirmId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormLawFirmNormLawFirmIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormLawFirmNormLawFirmId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormLawFirmNormLawFirmIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/associatedNormAttorneys',
    params,
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey>
  >({
    queryKey: getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normLawFirm(params)
        .associatedNormAttorneys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmNormLawFirmIdAssociatedNormAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormLawFirmNormLawFirmIdAssociatedNormAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/associatedNormJudges',
    params,
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey>
  >({
    queryKey: getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normLawFirm(params)
        .associatedNormJudges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmNormLawFirmIdAssociatedNormJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormLawFirmNormLawFirmIdAssociatedNormJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/associatedNormParties',
    params,
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey>
  >({
    queryKey: getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normLawFirm(params)
        .associatedNormParties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmNormLawFirmIdAssociatedNormParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormLawFirmNormLawFirmIdAssociatedNormParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<
    ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/caseCountAnalyticsByOpposingNormLawFirm',
    params,
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: Parameters<
    ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey>
  >({
    queryKey: getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normLawFirm(params)
        .caseCountAnalyticsByOpposingNormLawFirm.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.normLawFirm
              >['caseCountAnalyticsByOpposingNormLawFirm']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.normLawFirm
              >['caseCountAnalyticsByOpposingNormLawFirm']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormLawFirmSearchQueryKey(
  options?: Parameters<typeof client.normLawFirmSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normLawFirmSearch', '/normLawFirmSearch', keyArgs] as const
}

export function getNormLawFirmSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>['error'], null>,
>(options?: Parameters<typeof client.normLawFirmSearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmSearchQueryKey>
  >({
    queryKey: getNormLawFirmSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.normLawFirmSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normLawFirmSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNormLawFirmSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNormLawFirmSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normLawFirmSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNormLawFirmSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNormLawFirmSearchNormLawFirmSearchIdQueryKey(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normLawFirmSearch', '/normLawFirmSearch/{normLawFirmSearchId}', params, keyArgs] as const
}

export function getNormLawFirmSearchNormLawFirmSearchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormLawFirmSearchNormLawFirmSearchIdQueryKey>
  >({
    queryKey: getNormLawFirmSearchNormLawFirmSearchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normLawFirmSearch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormLawFirmSearchNormLawFirmSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmSearchNormLawFirmSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormLawFirmSearchNormLawFirmSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormLawFirmSearchNormLawFirmSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormLawFirmSearchNormLawFirmSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormLawFirmSearchNormLawFirmSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdQueryKey(params: Parameters<typeof client.normParty>[0]) {
  return ['normParty', '/normParty/{normPartyId}', params] as const
}

export function getNormPartyNormPartyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normParty>[0],
  options?: Parameters<ReturnType<typeof client.normParty>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartyNormPartyIdQueryKey>
  >({
    queryKey: getNormPartyNormPartyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normParty(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartyNormPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normParty>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normParty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormPartyNormPartyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormPartyNormPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normParty>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normParty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormPartyNormPartyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normParty', '/normParty/{normPartyId}/associatedNormAttorneys', params, keyArgs] as const
}

export function getNormPartyNormPartyIdAssociatedNormAttorneysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey>
  >({
    queryKey: getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normParty(params)
        .associatedNormAttorneys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartyNormPartyIdAssociatedNormAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormPartyNormPartyIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormPartyNormPartyIdAssociatedNormAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormPartyNormPartyIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdAssociatedNormJudgesQueryKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normParty', '/normParty/{normPartyId}/associatedNormJudges', params, keyArgs] as const
}

export function getNormPartyNormPartyIdAssociatedNormJudgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartyNormPartyIdAssociatedNormJudgesQueryKey>
  >({
    queryKey: getNormPartyNormPartyIdAssociatedNormJudgesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normParty(params)
        .associatedNormJudges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartyNormPartyIdAssociatedNormJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdAssociatedNormJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormPartyNormPartyIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormPartyNormPartyIdAssociatedNormJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdAssociatedNormJudgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormPartyNormPartyIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normParty', '/normParty/{normPartyId}/associatedNormLawFirms', params, keyArgs] as const
}

export function getNormPartyNormPartyIdAssociatedNormLawFirmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey>
  >({
    queryKey: getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normParty(params)
        .associatedNormLawFirms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartyNormPartyIdAssociatedNormLawFirms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormPartyNormPartyIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormPartyNormPartyIdAssociatedNormLawFirms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormPartyNormPartyIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<
    ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normParty',
    '/normParty/{normPartyId}/caseCountAnalyticsByOpposingNormParty',
    params,
    keyArgs,
  ] as const
}

export function getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<
    ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey>
  >({
    queryKey: getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normParty(params)
        .caseCountAnalyticsByOpposingNormParty.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNormPartySearchQueryKey(
  options?: Parameters<typeof client.normPartySearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normPartySearch', '/normPartySearch', keyArgs] as const
}

export function getNormPartySearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(options?: Parameters<typeof client.normPartySearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartySearchQueryKey>
  >({
    queryKey: getNormPartySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.normPartySearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartySearch<
  TData = Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normPartySearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNormPartySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNormPartySearch<
  TData = Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normPartySearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNormPartySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNormPartySearchNormPartySearchIdQueryKey(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normPartySearch', '/normPartySearch/{normPartySearchId}', params, keyArgs] as const
}

export function getNormPartySearchNormPartySearchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNormPartySearchNormPartySearchIdQueryKey>
  >({
    queryKey: getNormPartySearchNormPartySearchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .normPartySearch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNormPartySearchNormPartySearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartySearchNormPartySearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNormPartySearchNormPartySearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNormPartySearchNormPartySearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNormPartySearchNormPartySearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNormPartySearchNormPartySearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerImportCaseByCourtUsingCaseNumberQueryKey(
  options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacer', '/pacer/importCaseByCourtUsingCaseNumber', keyArgs] as const
}

export function getPacerImportCaseByCourtUsingCaseNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerImportCaseByCourtUsingCaseNumberQueryKey>
  >({
    queryKey: getPacerImportCaseByCourtUsingCaseNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacer.importCaseByCourtUsingCaseNumber.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerImportCaseByCourtUsingCaseNumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerImportCaseByCourtUsingCaseNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerImportCaseByCourtUsingCaseNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerImportCaseByCourtUsingCaseNumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerImportCaseByCourtUsingCaseNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerImportCaseByCourtUsingCaseNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorCaseSearchAllCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/allCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchAllCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorCaseSearchAllCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorCaseSearchAllCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.allCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorCaseSearchAllCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchAllCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorCaseSearchAllCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorCaseSearchAllCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchAllCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorCaseSearchAllCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorCaseSearchAppealCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/appealCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchAppealCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorCaseSearchAppealCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorCaseSearchAppealCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.appealCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorCaseSearchAppealCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchAppealCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorCaseSearchAppealCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorCaseSearchAppealCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchAppealCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorCaseSearchAppealCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/bankruptcyCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.bankruptcyCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorCaseSearchBankruptcyCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorCaseSearchBankruptcyCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorCaseSearchCivilCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/civilCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchCivilCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorCaseSearchCivilCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorCaseSearchCivilCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.civilCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorCaseSearchCivilCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchCivilCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorCaseSearchCivilCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorCaseSearchCivilCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchCivilCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorCaseSearchCivilCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/criminalCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchCriminalCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.criminalCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorCaseSearchCriminalCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorCaseSearchCriminalCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorCaseSearchCriminalCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorCaseSearchCriminalCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/multiDistrictCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.multiDistrictCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorCaseSearchMultiDistrictCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorCaseSearchMultiDistrictCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorPartySearchAllCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/allCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchAllCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorPartySearchAllCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorPartySearchAllCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.allCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorPartySearchAllCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchAllCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorPartySearchAllCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorPartySearchAllCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchAllCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorPartySearchAllCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorPartySearchAppealCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/appealCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchAppealCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorPartySearchAppealCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorPartySearchAppealCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.appealCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorPartySearchAppealCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchAppealCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorPartySearchAppealCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorPartySearchAppealCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchAppealCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorPartySearchAppealCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/bankruptcyCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchBankruptcyCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.bankruptcyCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorPartySearchBankruptcyCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorPartySearchBankruptcyCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorPartySearchBankruptcyCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorPartySearchBankruptcyCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorPartySearchCivilCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/civilCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchCivilCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorPartySearchCivilCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorPartySearchCivilCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.civilCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorPartySearchCivilCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchCivilCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorPartySearchCivilCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorPartySearchCivilCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchCivilCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorPartySearchCivilCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorPartySearchCriminalCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/criminalCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchCriminalCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorPartySearchCriminalCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorPartySearchCriminalCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.criminalCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorPartySearchCriminalCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchCriminalCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorPartySearchCriminalCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorPartySearchCriminalCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchCriminalCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorPartySearchCriminalCourtsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/multiDistrictCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey>
  >({
    queryKey: getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.multiDistrictCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCaseLocatorPartySearchMultiDistrictCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCaseLocatorPartySearchMultiDistrictCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPacerCredentialQueryKey(
  options?: Parameters<typeof client.pacerCredential.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCredential', '/pacerCredential', keyArgs] as const
}

export function getPacerCredentialQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(options?: Parameters<typeof client.pacerCredential.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCredentialQueryKey>
  >({
    queryKey: getPacerCredentialQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pacerCredential.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCredential<
  TData = Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pacerCredential.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPacerCredentialQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePacerCredential<
  TData = Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCredentialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pacerCredential.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPacerCredentialQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPacerCredentialMutationKey() {
  return ['pacerCredential', '/pacerCredential', 'PUT'] as const
}

export function getPutPacerCredentialMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pacerCredential.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pacerCredential.put>[0]
      options?: Parameters<typeof client.pacerCredential.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPacerCredentialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pacerCredential.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPacerCredential<
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pacerCredential.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pacerCredential.put>[0]
          options?: Parameters<typeof client.pacerCredential.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPacerCredentialMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPacerCredentialPacerUserIdQueryKey(
  params: Parameters<typeof client.pacerCredential>[0],
) {
  return ['pacerCredential', '/pacerCredential/{pacerUserId}', params] as const
}

export function getPacerCredentialPacerUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPacerCredentialPacerUserIdQueryKey>
  >({
    queryKey: getPacerCredentialPacerUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pacerCredential(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePacerCredentialPacerUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCredentialPacerUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPacerCredentialPacerUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePacerCredentialPacerUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPacerCredentialPacerUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPacerCredentialPacerUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePacerCredentialPacerUserIdMutationKey() {
  return ['pacerCredential', '/pacerCredential/{pacerUserId}', 'DELETE'] as const
}

export function getDeletePacerCredentialPacerUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pacerCredential>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePacerCredentialPacerUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pacerCredential(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePacerCredentialPacerUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePacerCredentialPacerUserIdMutationOptions<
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

export function getPartyPartyIdQueryKey(params: Parameters<typeof client.party>[0]) {
  return ['party', '/party/{partyId}', params] as const
}

export function getPartyPartyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.party>[0],
  options?: Parameters<ReturnType<typeof client.party>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPartyPartyIdQueryKey>
  >({
    queryKey: getPartyPartyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .party(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePartyPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartyPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPartyPartyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePartyPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartyPartyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPartyPartyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPartyPartyIdAssociatedAttorneysQueryKey(
  params: Parameters<typeof client.party>[0],
  options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['party', '/party/{partyId}/associatedAttorneys', params, keyArgs] as const
}

export function getPartyPartyIdAssociatedAttorneysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.party>[0],
  options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPartyPartyIdAssociatedAttorneysQueryKey>
  >({
    queryKey: getPartyPartyIdAssociatedAttorneysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .party(params)
        .associatedAttorneys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePartyPartyIdAssociatedAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartyPartyIdAssociatedAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPartyPartyIdAssociatedAttorneysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePartyPartyIdAssociatedAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartyPartyIdAssociatedAttorneysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPartyPartyIdAssociatedAttorneysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
