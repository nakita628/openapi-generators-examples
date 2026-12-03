import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAttorneyAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.attorney>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAttorneyAttorneyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAttorneyAttorneyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAttorneyAttorneyIdAssociatedParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.attorney>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAttorneyAttorneyIdAssociatedPartiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAttorneyAttorneyIdAssociatedPartiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBillingCycleUsageBillingCycle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.billingCycleUsage>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBillingCycleUsageBillingCycleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBillingCycleUsageBillingCycleQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBillingCycles<
  TData = Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBillingCyclesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billingCycles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBillingCyclesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCallbacks<
  TData = Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCallbacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.callbacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallbacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCaseCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseCaseIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCaseCaseIdAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdAttorneysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseCaseIdAttorneysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCaseIdDocketEntries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdDocketEntriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseCaseIdDocketEntriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCaseIdDocketEntriesPrimaryDocuments<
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
  params: () => Parameters<typeof client.case>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCaseIdDocketEntriesPrimaryDocumentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCaseCaseIdDocketEntriesSecondaryDocuments<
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
  params: () => Parameters<typeof client.case>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCaseIdDocketEntriesSecondaryDocumentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCaseCaseIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseCaseIdDocumentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCaseIdHearings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdHearingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseCaseIdHearingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCaseIdJudges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdJudgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseCaseIdJudgesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCaseCaseIdParties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdPartiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseCaseIdPartiesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCaseCaseIdRelatedCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.case>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCaseIdRelatedCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseCaseIdRelatedCasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByAreaOfLaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByAreaOfLawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByAreaOfLawQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCaseClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCaseClassQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCaseClassQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCaseFiledDate<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCaseFiledDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCaseFiledDateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCaseType<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCaseTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCaseTypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCaseTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCaseTypeGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCaseTypeGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCourt<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCourtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCaseCountAnalyticsByCourtQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCaseCountAnalyticsByCourtLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCourtLocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCourtLocationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCourtSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCourtSystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCourtSystemQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByCourtType<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByCourtTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByCourtTypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByJurisdictionGeoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByJurisdictionGeoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByNormAttorney<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByNormAttorneyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByNormAttorneyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByNormJudge<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByNormJudgeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByNormJudgeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByNormLawFirm<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByNormLawFirmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByNormLawFirmQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByNormParty<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByNormPartyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByNormPartyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByPartyRole<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByPartyRoleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByPartyRoleQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseCountAnalyticsByPartyRoleGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseCountAnalyticsByPartyRoleGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCaseCountAnalyticsByPartyRoleGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseDocumentCaseDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.caseDocument>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseDocumentCaseDocumentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseDocumentCaseDocumentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createCaseDocumentDownloadCaseDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.caseDocumentDownload>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseDocumentDownloadCaseDocumentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseDocumentDownloadCaseDocumentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutCaseDocumentOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseDocumentOrder.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.caseDocumentOrder.put>[0]
            options?: Parameters<typeof client.caseDocumentOrder.put>[1]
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
    const mutationDefaults = getPutCaseDocumentOrderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCaseDocumentOrderCallbacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseDocumentOrderCallbacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseDocumentOrderCallbacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.caseDocumentOrder.callbacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCaseExportCallbacks<
  TData = Extract<
    Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseExportCallbacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseExport.callbacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseExportCallbacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCaseExportCallbacksCaseExportCallbackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.caseExport.callbacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseExportCallbacksCaseExportCallbackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseExportCallbacksCaseExportCallbackIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCaseExportCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.caseExport>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseExportCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseExportCaseIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCaseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCaseSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseSearch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCaseSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCaseSearchCaseSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.caseSearch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseSearchCaseSearchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCaseSearchCaseSearchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutCaseTrack<
  TError = Exclude<Awaited<ReturnType<typeof client.caseTrack.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.caseTrack.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.caseTrack.put>[0]
            options?: Parameters<typeof client.caseTrack.put>[1]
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
    const mutationDefaults = getPutCaseTrackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCaseTrackCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.caseTrack>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseTrackCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseTrackCaseIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteCaseTrackCaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.caseTrack>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCaseTrackCaseIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCaseTracks<
  TData = Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCaseTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseTracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutCaseUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdate.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.caseUpdate.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.caseUpdate.put>[0]
            options?: Parameters<typeof client.caseUpdate.put>[1]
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
    const mutationDefaults = getPutCaseUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCaseUpdateCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.caseUpdate>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCaseUpdateCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseUpdateCaseIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCaseUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCaseUpdatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseUpdates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCaseUpdatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCourtCoverageCourtId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.courtCoverage>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCourtCoverageCourtIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCourtCoverageCourtIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDailyUsageDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.dailyUsage>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDailyUsageDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDailyUsageDateQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostGenerateNewToken<
  TError = Exclude<Awaited<ReturnType<typeof client.generateNewToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.generateNewToken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.generateNewToken.post>[0]
            options?: Parameters<typeof client.generateNewToken.post>[1]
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
    const mutationDefaults = getPostGenerateNewTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutInvalidateAllTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInvalidateAllTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutInvalidateToken<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateToken.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invalidateToken.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invalidateToken.put>[0]
            options?: Parameters<typeof client.invalidateToken.put>[1]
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
    const mutationDefaults = getPutInvalidateTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createJudgeJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.judge>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJudgeJudgeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.judge>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJudgeJudgeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutListAllTokenIds<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllTokenIds.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listAllTokenIds.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listAllTokenIds.put>[0]
            options?: Parameters<typeof client.listAllTokenIds.put>[1]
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
    const mutationDefaults = getPutListAllTokenIdsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMasterDataAreaOfLaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataAreaOfLawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataAreaOfLawQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataAreaOfLawAreaOfLawId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.areaOfLaw>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataAreaOfLawAreaOfLawIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataAreaOfLawAreaOfLawIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataAttorneyRepresentationType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataAttorneyRepresentationTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataAttorneyRepresentationTypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId<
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
  params: () => Parameters<typeof client.masterData.attorneyRepresentationType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataAttorneyType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.attorneyType.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataAttorneyTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataAttorneyTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataAttorneyTypeAttorneyTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.attorneyType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataAttorneyTypeAttorneyTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataAttorneyTypeAttorneyTypeIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseClass<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseClass.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseClassQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseClass.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCaseClassQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCaseClassCaseClassId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.caseClass>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseClassCaseClassIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseClassCaseClassIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseRelationshipType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseRelationshipTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseRelationshipTypeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseRelationshipTypeCaseRelationshipTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.caseRelationshipType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCaseStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCaseStatusCaseStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.caseStatus>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseStatusCaseStatusIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseStatusCaseStatusIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseStatusGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseStatusGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCaseStatusGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCaseStatusGroupCaseStatusGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.caseStatusGroup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseStatusGroupCaseStatusGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseType.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCaseTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCaseTypeCaseTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.caseType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseTypeCaseTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseTypeCaseTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCaseTypeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseTypeGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCaseTypeGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCaseTypeGroupCaseTypeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.caseTypeGroup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCaseTypeGroupCaseTypeGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCauseOfAction<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCauseOfActionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfAction.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCauseOfActionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCauseOfActionCauseOfActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.causeOfAction>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCauseOfActionCauseOfActionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCauseOfActionCauseOfActionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCauseOfActionAdditionalData<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCauseOfActionAdditionalDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCauseOfActionAdditionalDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId<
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
  params: () => Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCauseOfActionGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCauseOfActionGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCauseOfActionGroupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCauseOfActionGroupCauseOfActionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.causeOfActionGroup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCharge<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.charge.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.charge.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.charge.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.charge.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataChargeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataChargeChargeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.charge>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeChargeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataChargeChargeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataChargeAdditionalData<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeAdditionalDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataChargeAdditionalDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataChargeAdditionalDataChargeAdditionalDataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.chargeAdditionalData>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataChargeDegree<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeDegreeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeDegree.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataChargeDegreeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataChargeDegreeChargeDegreeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.chargeDegree>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeDegreeChargeDegreeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataChargeDegreeChargeDegreeIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataChargeGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataChargeGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataChargeGroupChargeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.chargeGroup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeGroupChargeGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataChargeGroupChargeGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataChargeSeverity<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeSeverityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataChargeSeverityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataChargeSeverityChargeSeverityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.chargeSeverity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataChargeSeverityChargeSeverityIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataChargeSeverityChargeSeverityIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourt<
  TData = Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.court.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCourtQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCourtCourtId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.court>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtCourtIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtCourtIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtCourtIdAppealCourts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.court>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtCourtIdAppealCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtCourtIdAppealCourtsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtCourtIdCourtLocations<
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
  params: () => Parameters<typeof client.masterData.court>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtCourtIdCourtLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtCourtIdCourtLocationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtCourtIdJurisdictionGeo<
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
  params: () => Parameters<typeof client.masterData.court>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtCourtIdJurisdictionGeoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtCourtIdJurisdictionGeoQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtLocation<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtLocation.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtLocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtLocation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCourtLocationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCourtLocationCourtLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.courtLocation>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtLocationCourtLocationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtLocationCourtLocationIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtLocationCourtLocationIdCourts<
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
  params: () => Parameters<typeof client.masterData.courtLocation>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtLocationCourtLocationIdCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtLocationCourtLocationIdCourtsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtServiceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtServiceStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtServiceStatusQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtServiceStatusCourtServiceStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.courtServiceStatus>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtServiceStatusCourtServiceStatusIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtSystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtSystem.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCourtSystemQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCourtSystemCourtSystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.courtSystem>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtSystemCourtSystemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtSystemCourtSystemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataCourtType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.courtType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtType.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataCourtTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataCourtTypeCourtTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.courtType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataCourtTypeCourtTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataCourtTypeCourtTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataJudgeType<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.judgeType.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataJudgeTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.judgeType.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataJudgeTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataJudgeTypeJudgeTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.judgeType>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataJudgeTypeJudgeTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataJudgeTypeJudgeTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataJurisdictionGeo<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataJurisdictionGeoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataJurisdictionGeoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataJurisdictionGeoJurisdictionGeoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataJurisdictionGeoJurisdictionGeoIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataJurisdictionGeoJurisdictionGeoIdCourts<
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
  params: () => Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataPartyRole<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRole.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataPartyRoleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRole.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataPartyRoleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataPartyRolePartyRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.partyRole>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataPartyRolePartyRoleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataPartyRolePartyRoleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMasterDataPartyRoleGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataPartyRoleGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMasterDataPartyRoleGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMasterDataPartyRoleGroupPartyRoleGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.masterData.partyRoleGroup>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMasterDataPartyRoleGroupPartyRoleGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormAttorneyNormAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.normAttorney>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormAttorneyNormAttorneyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormAttorneyNormAttorneyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormAttorneyNormAttorneyIdAssociatedNormJudges<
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
  params: () => Parameters<typeof client.normAttorney>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormAttorneyNormAttorneyIdAssociatedNormLawFirms<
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
  params: () => Parameters<typeof client.normAttorney>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormAttorneyNormAttorneyIdAssociatedNormParties<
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
  params: () => Parameters<typeof client.normAttorney>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney<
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
  params: () => Parameters<typeof client.normAttorney>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormAttorneySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normAttorneySearch.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormAttorneySearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normAttorneySearch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNormAttorneySearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNormAttorneySearchNormAttorneySearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.normAttorneySearch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormAttorneySearchNormAttorneySearchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormAttorneySearchNormAttorneySearchIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormJudgeNormJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.normJudge>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormJudgeNormJudgeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormJudgeNormJudgeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormJudgeNormJudgeIdAssociatedNormAttorneys<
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
  params: () => Parameters<typeof client.normJudge>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormJudgeNormJudgeIdAssociatedNormLawFirms<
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
  params: () => Parameters<typeof client.normJudge>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormJudgeNormJudgeIdAssociatedNormParties<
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
  params: () => Parameters<typeof client.normJudge>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormJudgeNormJudgeIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormJudgeSearch<
  TData = Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNormJudgeSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normJudgeSearch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNormJudgeSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNormJudgeSearchNormJudgeSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.normJudgeSearch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormJudgeSearchNormJudgeSearchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormJudgeSearchNormJudgeSearchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormLawFirmNormLawFirmId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.normLawFirm>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormLawFirmNormLawFirmIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormLawFirmNormLawFirmIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormLawFirmNormLawFirmIdAssociatedNormAttorneys<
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
  params: () => Parameters<typeof client.normLawFirm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormLawFirmNormLawFirmIdAssociatedNormJudges<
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
  params: () => Parameters<typeof client.normLawFirm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormLawFirmNormLawFirmIdAssociatedNormParties<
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
  params: () => Parameters<typeof client.normLawFirm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm<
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
  params: () => Parameters<typeof client.normLawFirm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormLawFirmSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormLawFirmSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normLawFirmSearch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNormLawFirmSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNormLawFirmSearchNormLawFirmSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.normLawFirmSearch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormLawFirmSearchNormLawFirmSearchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormLawFirmSearchNormLawFirmSearchIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormPartyNormPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.normParty>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormPartyNormPartyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normParty>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormPartyNormPartyIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createNormPartyNormPartyIdAssociatedNormAttorneys<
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
  params: () => Parameters<typeof client.normParty>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormPartyNormPartyIdAssociatedNormAttorneysQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormPartyNormPartyIdAssociatedNormJudges<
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
  params: () => Parameters<typeof client.normParty>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormPartyNormPartyIdAssociatedNormJudgesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormPartyNormPartyIdAssociatedNormJudgesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormPartyNormPartyIdAssociatedNormLawFirms<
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
  params: () => Parameters<typeof client.normParty>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormPartyNormPartyIdAssociatedNormLawFirmsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty<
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
  params: () => Parameters<typeof client.normParty>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createNormPartySearch<
  TData = Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNormPartySearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normPartySearch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNormPartySearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createNormPartySearchNormPartySearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.normPartySearch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNormPartySearchNormPartySearchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNormPartySearchNormPartySearchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerImportCaseByCourtUsingCaseNumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerImportCaseByCourtUsingCaseNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerImportCaseByCourtUsingCaseNumberQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorCaseSearchAllCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorCaseSearchAllCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorCaseSearchAllCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorCaseSearchAppealCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorCaseSearchAppealCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorCaseSearchAppealCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorCaseSearchBankruptcyCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorCaseSearchCivilCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorCaseSearchCivilCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorCaseSearchCivilCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorCaseSearchCriminalCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorCaseSearchCriminalCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorCaseSearchMultiDistrictCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorPartySearchAllCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorPartySearchAllCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorPartySearchAllCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorPartySearchAppealCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorPartySearchAppealCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorPartySearchAppealCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorPartySearchBankruptcyCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorPartySearchBankruptcyCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorPartySearchCivilCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorPartySearchCivilCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorPartySearchCivilCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorPartySearchCriminalCourts<
  TData = Extract<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorPartySearchCriminalCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorPartySearchCriminalCourtsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPacerCaseLocatorPartySearchMultiDistrictCourts<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPacerCredential<
  TData = Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCredentialQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pacerCredential.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPacerCredentialQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutPacerCredential<
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pacerCredential.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pacerCredential.put>[0]
            options?: Parameters<typeof client.pacerCredential.put>[1]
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
    const mutationDefaults = getPutPacerCredentialMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPacerCredentialPacerUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.pacerCredential>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPacerCredentialPacerUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPacerCredentialPacerUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeletePacerCredentialPacerUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pacerCredential>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePacerCredentialPacerUserIdMutationOptions<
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

export function createPartyPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.party>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPartyPartyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPartyPartyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPartyPartyIdAssociatedAttorneys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.party>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPartyPartyIdAssociatedAttorneysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPartyPartyIdAssociatedAttorneysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
