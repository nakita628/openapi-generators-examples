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

export function getAttorneyAttorneyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.attorney>[0]>,
) {
  return ['attorney', '/attorney/{attorneyId}', toValue(params)] as const
}

export function getAttorneyAttorneyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.attorney>[0]>,
  options?: Parameters<ReturnType<typeof client.attorney>['get']>[0],
) {
  return {
    queryKey: computed(() => getAttorneyAttorneyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .attorney(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAttorneyAttorneyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attorney>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAttorneyAttorneyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attorney>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAttorneyAttorneyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .attorney(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAttorneyAttorneyIdAssociatedPartiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.attorney>[0]>,
  options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attorney', '/attorney/{attorneyId}/associatedParties', toValue(params), keyArgs] as const
}

export function getAttorneyAttorneyIdAssociatedPartiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.attorney>[0]>,
  options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0],
) {
  return {
    queryKey: computed(() => getAttorneyAttorneyIdAssociatedPartiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .attorney(toValue(params))
        .associatedParties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.attorney>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAttorneyAttorneyIdAssociatedPartiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAttorneyAttorneyIdAssociatedPartiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .attorney(toValue(params))
          .associatedParties.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillingCycleUsageBillingCycleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.billingCycleUsage>[0]>,
) {
  return ['billingCycleUsage', '/billingCycleUsage/{billingCycle}', toValue(params)] as const
}

export function getBillingCycleUsageBillingCycleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.billingCycleUsage>[0]>,
  options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0],
) {
  return {
    queryKey: computed(() => getBillingCycleUsageBillingCycleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .billingCycleUsage(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.billingCycleUsage>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBillingCycleUsageBillingCycleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBillingCycleUsageBillingCycleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .billingCycleUsage(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBillingCyclesQueryKey() {
  return ['billingCycles', '/billingCycles'] as const
}

export function getBillingCyclesQueryOptions(
  options?: Parameters<typeof client.billingCycles.get>[0],
) {
  return {
    queryKey: getBillingCyclesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.billingCycles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBillingCycles<
  TData = Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
          ReturnType<typeof getBillingCyclesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billingCycles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBillingCyclesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.billingCycles.get({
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

export function getCallbacksQueryKey(options?: Parameters<typeof client.callbacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['callbacks', '/callbacks', keyArgs] as const
}

export function getCallbacksQueryOptions(options?: Parameters<typeof client.callbacks.get>[0]) {
  return {
    queryKey: getCallbacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.callbacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCallbacks<
  TData = Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
          ReturnType<typeof getCallbacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCallbacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.callbacks.get({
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

export function getCaseCaseIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>) {
  return ['case', '/case/{caseId}', toValue(params)] as const
}

export function getCaseCaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCaseCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdAttorneysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/attorneys', toValue(params), keyArgs] as const
}

export function getCaseCaseIdAttorneysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdAttorneysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .attorneys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdAttorneysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdAttorneysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .attorneys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdDocketEntriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries', toValue(params), keyArgs] as const
}

export function getCaseCaseIdDocketEntriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdDocketEntriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .docketEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdDocketEntriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdDocketEntriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .docketEntries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'case',
    '/case/{caseId}/docketEntries/primaryDocuments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCaseCaseIdDocketEntriesPrimaryDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .docketEntries.primaryDocuments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCaseCaseIdDocketEntriesPrimaryDocumentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .docketEntries.primaryDocuments.get({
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

export function getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'case',
    '/case/{caseId}/docketEntries/secondaryDocuments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCaseCaseIdDocketEntriesSecondaryDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .docketEntries.secondaryDocuments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCaseCaseIdDocketEntriesSecondaryDocumentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .docketEntries.secondaryDocuments.get({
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

export function getCaseCaseIdDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/documents', toValue(params), keyArgs] as const
}

export function getCaseCaseIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdDocumentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdHearingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/hearings', toValue(params), keyArgs] as const
}

export function getCaseCaseIdHearingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdHearingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .hearings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdHearingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdHearingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .hearings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdJudgesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/judges', toValue(params), keyArgs] as const
}

export function getCaseCaseIdJudgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdJudgesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .judges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdJudgesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdJudgesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .judges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdPartiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/parties', toValue(params), keyArgs] as const
}

export function getCaseCaseIdPartiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdPartiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .parties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdPartiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdPartiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .parties.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseCaseIdRelatedCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/relatedCases', toValue(params), keyArgs] as const
}

export function getCaseCaseIdRelatedCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseCaseIdRelatedCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .case(toValue(params))
        .relatedCases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.case>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCaseIdRelatedCasesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseCaseIdRelatedCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .case(toValue(params))
          .relatedCases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getCaseCountAnalyticsByAreaOfLawQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByAreaOfLawQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByAreaOfLaw.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByAreaOfLawQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByAreaOfLawQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByAreaOfLaw.get({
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

export function getCaseCountAnalyticsByCaseClassQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCaseClass', '/caseCountAnalyticsByCaseClass', keyArgs] as const
}

export function getCaseCountAnalyticsByCaseClassQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCaseClassQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCaseClass.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCaseClassQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCaseClassQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCaseClass.get({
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

export function getCaseCountAnalyticsByCaseFiledDateQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCaseFiledDateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCaseFiledDate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCaseFiledDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCaseFiledDateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCaseFiledDate.get({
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

export function getCaseCountAnalyticsByCaseTypeQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCaseType', '/caseCountAnalyticsByCaseType', keyArgs] as const
}

export function getCaseCountAnalyticsByCaseTypeQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCaseTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCaseType.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCaseTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCaseTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCaseType.get({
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

export function getCaseCountAnalyticsByCaseTypeGroupQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCaseTypeGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCaseTypeGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCaseTypeGroupQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCaseTypeGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCaseTypeGroup.get({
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

export function getCaseCountAnalyticsByCourtQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourt', '/caseCountAnalyticsByCourt', keyArgs] as const
}

export function getCaseCountAnalyticsByCourtQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCourtQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCourt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCourtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCourtQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCourt.get({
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

export function getCaseCountAnalyticsByCourtLocationQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCourtLocationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCourtLocation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCourtLocationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCourtLocationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCourtLocation.get({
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

export function getCaseCountAnalyticsByCourtSystemQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourtSystem', '/caseCountAnalyticsByCourtSystem', keyArgs] as const
}

export function getCaseCountAnalyticsByCourtSystemQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCourtSystemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCourtSystem.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCourtSystemQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCourtSystemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCourtSystem.get({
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

export function getCaseCountAnalyticsByCourtTypeQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourtType', '/caseCountAnalyticsByCourtType', keyArgs] as const
}

export function getCaseCountAnalyticsByCourtTypeQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByCourtTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByCourtType.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByCourtTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByCourtTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByCourtType.get({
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

export function getCaseCountAnalyticsByJurisdictionGeoQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByJurisdictionGeoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByJurisdictionGeo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByJurisdictionGeoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByJurisdictionGeoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByJurisdictionGeo.get({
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

export function getCaseCountAnalyticsByNormAttorneyQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormAttorney', '/caseCountAnalyticsByNormAttorney', keyArgs] as const
}

export function getCaseCountAnalyticsByNormAttorneyQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByNormAttorneyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByNormAttorney.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByNormAttorneyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByNormAttorneyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByNormAttorney.get({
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

export function getCaseCountAnalyticsByNormJudgeQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormJudge', '/caseCountAnalyticsByNormJudge', keyArgs] as const
}

export function getCaseCountAnalyticsByNormJudgeQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByNormJudgeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByNormJudge.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByNormJudgeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByNormJudgeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByNormJudge.get({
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

export function getCaseCountAnalyticsByNormLawFirmQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormLawFirm', '/caseCountAnalyticsByNormLawFirm', keyArgs] as const
}

export function getCaseCountAnalyticsByNormLawFirmQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByNormLawFirmQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByNormLawFirm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByNormLawFirmQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByNormLawFirmQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByNormLawFirm.get({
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

export function getCaseCountAnalyticsByNormPartyQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormParty', '/caseCountAnalyticsByNormParty', keyArgs] as const
}

export function getCaseCountAnalyticsByNormPartyQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByNormPartyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByNormParty.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByNormPartyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByNormPartyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByNormParty.get({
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

export function getCaseCountAnalyticsByPartyRoleQueryKey(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByPartyRole', '/caseCountAnalyticsByPartyRole', keyArgs] as const
}

export function getCaseCountAnalyticsByPartyRoleQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByPartyRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByPartyRole.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByPartyRoleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByPartyRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByPartyRole.get({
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

export function getCaseCountAnalyticsByPartyRoleGroupQueryOptions(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0],
) {
  return {
    queryKey: getCaseCountAnalyticsByPartyRoleGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseCountAnalyticsByPartyRoleGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseCountAnalyticsByPartyRoleGroupQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCaseCountAnalyticsByPartyRoleGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseCountAnalyticsByPartyRoleGroup.get({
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

export function getCaseDocumentCaseDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocument>[0]>,
) {
  return ['caseDocument', '/caseDocument/{caseDocumentId}', toValue(params)] as const
}

export function getCaseDocumentCaseDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocument>[0]>,
  options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseDocumentCaseDocumentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .caseDocument(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocument>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseDocumentCaseDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseDocumentCaseDocumentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .caseDocument(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseDocumentDownloadCaseDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocumentDownload>[0]>,
  options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseDocumentDownload',
    '/caseDocumentDownload/{caseDocumentId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCaseDocumentDownloadCaseDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocumentDownload>[0]>,
  options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseDocumentDownloadCaseDocumentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .caseDocumentDownload(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocumentDownload>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseDocumentDownloadCaseDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCaseDocumentDownloadCaseDocumentIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .caseDocumentDownload(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getCaseDocumentOrderCallbacksQueryOptions(
  options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0],
) {
  return {
    queryKey: getCaseDocumentOrderCallbacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseDocumentOrder.callbacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseDocumentOrderCallbacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCaseDocumentOrderCallbacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseDocumentOrder.callbacks.get({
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

export function getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocumentOrder.callbacks>[0]>,
) {
  return [
    'caseDocumentOrder',
    '/caseDocumentOrder/callbacks/{caseDocumentOrderCallbackId}',
    toValue(params),
  ] as const
}

export function getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocumentOrder.callbacks>[0]>,
  options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseDocumentOrder
        .callbacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.caseDocumentOrder.callbacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseDocumentOrder
          .callbacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getCaseExportCallbacksQueryOptions(
  options?: Parameters<typeof client.caseExport.callbacks.get>[0],
) {
  return {
    queryKey: getCaseExportCallbacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseExport.callbacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.caseExport.callbacks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseExportCallbacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseExport.callbacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCaseExportCallbacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseExport.callbacks.get({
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

export function getCaseExportCallbacksCaseExportCallbackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseExport.callbacks>[0]>,
) {
  return ['caseExport', '/caseExport/callbacks/{caseExportCallbackId}', toValue(params)] as const
}

export function getCaseExportCallbacksCaseExportCallbackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseExport.callbacks>[0]>,
  options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseExportCallbacksCaseExportCallbackIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseExport
        .callbacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.caseExport.callbacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseExportCallbacksCaseExportCallbackIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseExportCallbacksCaseExportCallbackIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseExport
          .callbacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseExportCaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseExport>[0]>,
) {
  return ['caseExport', '/caseExport/{caseId}', toValue(params)] as const
}

export function getCaseExportCaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseExport>[0]>,
  options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseExportCaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .caseExport(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCaseExportCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.caseExport>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseExportCaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseExportCaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .caseExport(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseSearchQueryKey(options: Parameters<typeof client.caseSearch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseSearch', '/caseSearch', keyArgs] as const
}

export function getCaseSearchQueryOptions(options: Parameters<typeof client.caseSearch.get>[0]) {
  return {
    queryKey: getCaseSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseSearch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCaseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
          ReturnType<typeof getCaseSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.caseSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCaseSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseSearch.get({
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

export function getCaseSearchCaseSearchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseSearch>[0]>,
  options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseSearch', '/caseSearch/{caseSearchId}', toValue(params), keyArgs] as const
}

export function getCaseSearchCaseSearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseSearch>[0]>,
  options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseSearchCaseSearchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .caseSearch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCaseSearchCaseSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.caseSearch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseSearchCaseSearchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCaseSearchCaseSearchIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .caseSearch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.caseTrack.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.caseTrack.put>[0]
            options?: Parameters<typeof client.caseTrack.put>[1]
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

export function getCaseTrackCaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseTrack>[0]>,
) {
  return ['caseTrack', '/caseTrack/{caseId}', toValue(params)] as const
}

export function getCaseTrackCaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseTrack>[0]>,
  options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseTrackCaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .caseTrack(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCaseTrackCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.caseTrack>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseTrackCaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseTrackCaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .caseTrack(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.caseTrack>[0]>) {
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
      const { data, error } = await client.caseTrack(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.caseTrack>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCaseTracksQueryOptions(options?: Parameters<typeof client.caseTracks.get>[0]) {
  return {
    queryKey: getCaseTracksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseTracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCaseTracks<
  TData = Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
          ReturnType<typeof getCaseTracksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseTracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCaseTracksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseTracks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.caseUpdate.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.caseUpdate.put>[0]
            options?: Parameters<typeof client.caseUpdate.put>[1]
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

export function getCaseUpdateCaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.caseUpdate>[0]>,
) {
  return ['caseUpdate', '/caseUpdate/{caseId}', toValue(params)] as const
}

export function getCaseUpdateCaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.caseUpdate>[0]>,
  options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0],
) {
  return {
    queryKey: computed(() => getCaseUpdateCaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .caseUpdate(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCaseUpdateCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.caseUpdate>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCaseUpdateCaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCaseUpdateCaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .caseUpdate(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCaseUpdatesQueryKey(options?: Parameters<typeof client.caseUpdates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseUpdates', '/caseUpdates', keyArgs] as const
}

export function getCaseUpdatesQueryOptions(options?: Parameters<typeof client.caseUpdates.get>[0]) {
  return {
    queryKey: getCaseUpdatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.caseUpdates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCaseUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
          ReturnType<typeof getCaseUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.caseUpdates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCaseUpdatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.caseUpdates.get({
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

export function getCourtCoverageCourtIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.courtCoverage>[0]>,
) {
  return ['courtCoverage', '/courtCoverage/{courtId}', toValue(params)] as const
}

export function getCourtCoverageCourtIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.courtCoverage>[0]>,
  options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0],
) {
  return {
    queryKey: computed(() => getCourtCoverageCourtIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .courtCoverage(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.courtCoverage>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCourtCoverageCourtIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCourtCoverageCourtIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .courtCoverage(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDailyUsageDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dailyUsage>[0]>,
) {
  return ['dailyUsage', '/dailyUsage/{date}', toValue(params)] as const
}

export function getDailyUsageDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dailyUsage>[0]>,
  options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0],
) {
  return {
    queryKey: computed(() => getDailyUsageDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dailyUsage(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDailyUsageDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dailyUsage>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDailyUsageDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDailyUsageDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dailyUsage(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invalidateToken.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invalidateToken.put>[0]
            options?: Parameters<typeof client.invalidateToken.put>[1]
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

export function getJudgeJudgeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.judge>[0]>,
) {
  return ['judge', '/judge/{judgeId}', toValue(params)] as const
}

export function getJudgeJudgeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.judge>[0]>,
  options?: Parameters<ReturnType<typeof client.judge>['get']>[0],
) {
  return {
    queryKey: computed(() => getJudgeJudgeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .judge(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJudgeJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.judge>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJudgeJudgeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.judge>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJudgeJudgeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .judge(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listAllTokenIds.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listAllTokenIds.put>[0]
            options?: Parameters<typeof client.listAllTokenIds.put>[1]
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

export function getMasterDataAreaOfLawQueryOptions(
  options?: Parameters<typeof client.masterData.areaOfLaw.get>[0],
) {
  return {
    queryKey: getMasterDataAreaOfLawQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.areaOfLaw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataAreaOfLawQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataAreaOfLawQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.areaOfLaw.get({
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

export function getMasterDataAreaOfLawAreaOfLawIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.areaOfLaw>[0]>,
) {
  return ['masterData', '/masterData/areaOfLaw/{areaOfLawId}', toValue(params)] as const
}

export function getMasterDataAreaOfLawAreaOfLawIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.areaOfLaw>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataAreaOfLawAreaOfLawIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .areaOfLaw(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.areaOfLaw>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataAreaOfLawAreaOfLawIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataAreaOfLawAreaOfLawIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .areaOfLaw(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataAttorneyRepresentationTypeQueryOptions(
  options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0],
) {
  return {
    queryKey: getMasterDataAttorneyRepresentationTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.attorneyRepresentationType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataAttorneyRepresentationTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMasterDataAttorneyRepresentationTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.attorneyRepresentationType.get({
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

export function getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.attorneyRepresentationType>[0]>,
) {
  return [
    'masterData',
    '/masterData/attorneyRepresentationType/{attorneyRepresentationTypeId}',
    toValue(params),
  ] as const
}

export function getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.attorneyRepresentationType>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .attorneyRepresentationType(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.attorneyRepresentationType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .attorneyRepresentationType(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataAttorneyTypeQueryOptions(
  options?: Parameters<typeof client.masterData.attorneyType.get>[0],
) {
  return {
    queryKey: getMasterDataAttorneyTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.attorneyType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataAttorneyTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.attorneyType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataAttorneyTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.attorneyType.get({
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

export function getMasterDataAttorneyTypeAttorneyTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.attorneyType>[0]>,
) {
  return ['masterData', '/masterData/attorneyType/{attorneyTypeId}', toValue(params)] as const
}

export function getMasterDataAttorneyTypeAttorneyTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.attorneyType>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataAttorneyTypeAttorneyTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .attorneyType(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.attorneyType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataAttorneyTypeAttorneyTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataAttorneyTypeAttorneyTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .attorneyType(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCaseClassQueryOptions(
  options?: Parameters<typeof client.masterData.caseClass.get>[0],
) {
  return {
    queryKey: getMasterDataCaseClassQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.caseClass.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseClass.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseClassQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseClass.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCaseClassQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.caseClass.get({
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

export function getMasterDataCaseClassCaseClassIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseClass>[0]>,
) {
  return ['masterData', '/masterData/caseClass/{caseClassId}', toValue(params)] as const
}

export function getMasterDataCaseClassCaseClassIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseClass>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCaseClassCaseClassIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .caseClass(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseClass>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseClassCaseClassIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCaseClassCaseClassIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .caseClass(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCaseRelationshipTypeQueryOptions(
  options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0],
) {
  return {
    queryKey: getMasterDataCaseRelationshipTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.caseRelationshipType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseRelationshipTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMasterDataCaseRelationshipTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.caseRelationshipType.get({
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

export function getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseRelationshipType>[0]>,
) {
  return [
    'masterData',
    '/masterData/caseRelationshipType/{caseRelationshipTypeId}',
    toValue(params),
  ] as const
}

export function getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseRelationshipType>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .caseRelationshipType(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseRelationshipType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataCaseRelationshipTypeCaseRelationshipTypeIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .caseRelationshipType(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCaseStatusQueryOptions(
  options?: Parameters<typeof client.masterData.caseStatus.get>[0],
) {
  return {
    queryKey: getMasterDataCaseStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.caseStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCaseStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.caseStatus.get({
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

export function getMasterDataCaseStatusCaseStatusIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseStatus>[0]>,
) {
  return ['masterData', '/masterData/caseStatus/{caseStatusId}', toValue(params)] as const
}

export function getMasterDataCaseStatusCaseStatusIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseStatus>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCaseStatusCaseStatusIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .caseStatus(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseStatus>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseStatusCaseStatusIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCaseStatusCaseStatusIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .caseStatus(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCaseStatusGroupQueryOptions(
  options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0],
) {
  return {
    queryKey: getMasterDataCaseStatusGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.caseStatusGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseStatusGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCaseStatusGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.caseStatusGroup.get({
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

export function getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseStatusGroup>[0]>,
) {
  return ['masterData', '/masterData/caseStatusGroup/{caseStatusGroupId}', toValue(params)] as const
}

export function getMasterDataCaseStatusGroupCaseStatusGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseStatusGroup>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .caseStatusGroup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseStatusGroup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCaseStatusGroupCaseStatusGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .caseStatusGroup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCaseTypeQueryOptions(
  options?: Parameters<typeof client.masterData.caseType.get>[0],
) {
  return {
    queryKey: getMasterDataCaseTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.caseType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCaseTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.caseType.get({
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

export function getMasterDataCaseTypeCaseTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseType>[0]>,
) {
  return ['masterData', '/masterData/caseType/{caseTypeId}', toValue(params)] as const
}

export function getMasterDataCaseTypeCaseTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseType>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCaseTypeCaseTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .caseType(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseTypeCaseTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCaseTypeCaseTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .caseType(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCaseTypeGroupQueryOptions(
  options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0],
) {
  return {
    queryKey: getMasterDataCaseTypeGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.caseTypeGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseTypeGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCaseTypeGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.caseTypeGroup.get({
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

export function getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseTypeGroup>[0]>,
) {
  return ['masterData', '/masterData/caseTypeGroup/{caseTypeGroupId}', toValue(params)] as const
}

export function getMasterDataCaseTypeGroupCaseTypeGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseTypeGroup>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .caseTypeGroup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.caseTypeGroup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCaseTypeGroupCaseTypeGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .caseTypeGroup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCauseOfActionQueryOptions(
  options?: Parameters<typeof client.masterData.causeOfAction.get>[0],
) {
  return {
    queryKey: getMasterDataCauseOfActionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.causeOfAction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCauseOfActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.causeOfAction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCauseOfActionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.causeOfAction.get({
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

export function getMasterDataCauseOfActionCauseOfActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfAction>[0]>,
) {
  return ['masterData', '/masterData/causeOfAction/{causeOfActionId}', toValue(params)] as const
}

export function getMasterDataCauseOfActionCauseOfActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfAction>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCauseOfActionCauseOfActionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .causeOfAction(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfAction>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCauseOfActionCauseOfActionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCauseOfActionCauseOfActionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .causeOfAction(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCauseOfActionAdditionalDataQueryOptions(
  options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0],
) {
  return {
    queryKey: getMasterDataCauseOfActionAdditionalDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.causeOfActionAdditionalData.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCauseOfActionAdditionalDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMasterDataCauseOfActionAdditionalDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.causeOfActionAdditionalData.get({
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

export function getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfActionAdditionalData>[0]>,
) {
  return [
    'masterData',
    '/masterData/causeOfActionAdditionalData/{causeOfActionAdditionalDataId}',
    toValue(params),
  ] as const
}

export function getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfActionAdditionalData>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .causeOfActionAdditionalData(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfActionAdditionalData>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .causeOfActionAdditionalData(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCauseOfActionGroupQueryOptions(
  options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0],
) {
  return {
    queryKey: getMasterDataCauseOfActionGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.causeOfActionGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCauseOfActionGroupQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMasterDataCauseOfActionGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.causeOfActionGroup.get({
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

export function getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfActionGroup>[0]>,
) {
  return [
    'masterData',
    '/masterData/causeOfActionGroup/{causeOfActionGroupId}',
    toValue(params),
  ] as const
}

export function getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfActionGroup>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .causeOfActionGroup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.causeOfActionGroup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCauseOfActionGroupCauseOfActionGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .causeOfActionGroup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataChargeQueryOptions(
  options?: Parameters<typeof client.masterData.charge.get>[0],
) {
  return {
    queryKey: getMasterDataChargeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.charge.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.charge.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.charge.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.charge.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataChargeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.charge.get({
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

export function getMasterDataChargeChargeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.charge>[0]>,
) {
  return ['masterData', '/masterData/charge/{chargeId}', toValue(params)] as const
}

export function getMasterDataChargeChargeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.charge>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataChargeChargeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .charge(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.charge>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeChargeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataChargeChargeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .charge(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataChargeAdditionalDataQueryOptions(
  options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0],
) {
  return {
    queryKey: getMasterDataChargeAdditionalDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.chargeAdditionalData.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeAdditionalDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMasterDataChargeAdditionalDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.chargeAdditionalData.get({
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

export function getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeAdditionalData>[0]>,
) {
  return [
    'masterData',
    '/masterData/chargeAdditionalData/{chargeAdditionalDataId}',
    toValue(params),
  ] as const
}

export function getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeAdditionalData>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .chargeAdditionalData(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeAdditionalData>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataChargeAdditionalDataChargeAdditionalDataIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .chargeAdditionalData(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataChargeDegreeQueryOptions(
  options?: Parameters<typeof client.masterData.chargeDegree.get>[0],
) {
  return {
    queryKey: getMasterDataChargeDegreeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.chargeDegree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeDegreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeDegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataChargeDegreeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.chargeDegree.get({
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

export function getMasterDataChargeDegreeChargeDegreeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeDegree>[0]>,
) {
  return ['masterData', '/masterData/chargeDegree/{chargeDegreeId}', toValue(params)] as const
}

export function getMasterDataChargeDegreeChargeDegreeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeDegree>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataChargeDegreeChargeDegreeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .chargeDegree(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeDegree>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeDegreeChargeDegreeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataChargeDegreeChargeDegreeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .chargeDegree(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataChargeGroupQueryOptions(
  options?: Parameters<typeof client.masterData.chargeGroup.get>[0],
) {
  return {
    queryKey: getMasterDataChargeGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.chargeGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataChargeGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.chargeGroup.get({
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

export function getMasterDataChargeGroupChargeGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeGroup>[0]>,
) {
  return ['masterData', '/masterData/chargeGroup/{chargeGroupId}', toValue(params)] as const
}

export function getMasterDataChargeGroupChargeGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeGroup>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataChargeGroupChargeGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .chargeGroup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeGroup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeGroupChargeGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataChargeGroupChargeGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .chargeGroup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataChargeSeverityQueryOptions(
  options?: Parameters<typeof client.masterData.chargeSeverity.get>[0],
) {
  return {
    queryKey: getMasterDataChargeSeverityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.chargeSeverity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeSeverityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataChargeSeverityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.chargeSeverity.get({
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

export function getMasterDataChargeSeverityChargeSeverityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeSeverity>[0]>,
) {
  return ['masterData', '/masterData/chargeSeverity/{chargeSeverityId}', toValue(params)] as const
}

export function getMasterDataChargeSeverityChargeSeverityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeSeverity>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataChargeSeverityChargeSeverityIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .chargeSeverity(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.chargeSeverity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataChargeSeverityChargeSeverityIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataChargeSeverityChargeSeverityIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .chargeSeverity(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCourtQueryOptions(
  options?: Parameters<typeof client.masterData.court.get>[0],
) {
  return {
    queryKey: getMasterDataCourtQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.court.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMasterDataCourt<
  TData = Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
          ReturnType<typeof getMasterDataCourtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.court.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCourtQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.court.get({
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

export function getMasterDataCourtCourtIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
) {
  return ['masterData', '/masterData/court/{courtId}', toValue(params)] as const
}

export function getMasterDataCourtCourtIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtCourtIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .court(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtCourtIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCourtCourtIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .court(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdAppealCourtsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/court/{courtId}/appealCourts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMasterDataCourtCourtIdAppealCourtsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtCourtIdAppealCourtsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .court(toValue(params))
        .appealCourts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtCourtIdAppealCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataCourtCourtIdAppealCourtsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .court(toValue(params))
          .appealCourts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdCourtLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/court/{courtId}/courtLocations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMasterDataCourtCourtIdCourtLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtCourtIdCourtLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .court(toValue(params))
        .courtLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtCourtIdCourtLocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataCourtCourtIdCourtLocationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .court(toValue(params))
          .courtLocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMasterDataCourtCourtIdJurisdictionGeoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/court/{courtId}/jurisdictionGeo',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMasterDataCourtCourtIdJurisdictionGeoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtCourtIdJurisdictionGeoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .court(toValue(params))
        .jurisdictionGeo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.court>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtCourtIdJurisdictionGeoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataCourtCourtIdJurisdictionGeoQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .court(toValue(params))
          .jurisdictionGeo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCourtLocationQueryOptions(
  options?: Parameters<typeof client.masterData.courtLocation.get>[0],
) {
  return {
    queryKey: getMasterDataCourtLocationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.courtLocation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtLocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtLocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCourtLocationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.courtLocation.get({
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

export function getMasterDataCourtLocationCourtLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtLocation>[0]>,
) {
  return ['masterData', '/masterData/courtLocation/{courtLocationId}', toValue(params)] as const
}

export function getMasterDataCourtLocationCourtLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtLocationCourtLocationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .courtLocation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtLocation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtLocationCourtLocationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCourtLocationCourtLocationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .courtLocation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMasterDataCourtLocationCourtLocationIdCourtsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/courtLocation/{courtLocationId}/courts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMasterDataCourtLocationCourtLocationIdCourtsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMasterDataCourtLocationCourtLocationIdCourtsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .courtLocation(toValue(params))
        .courts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtLocation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtLocationCourtLocationIdCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataCourtLocationCourtLocationIdCourtsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .courtLocation(toValue(params))
          .courts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCourtServiceStatusQueryOptions(
  options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0],
) {
  return {
    queryKey: getMasterDataCourtServiceStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.courtServiceStatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtServiceStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMasterDataCourtServiceStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.courtServiceStatus.get({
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

export function getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtServiceStatus>[0]>,
) {
  return [
    'masterData',
    '/masterData/courtServiceStatus/{courtServiceStatusId}',
    toValue(params),
  ] as const
}

export function getMasterDataCourtServiceStatusCourtServiceStatusIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtServiceStatus>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .courtServiceStatus(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtServiceStatus>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCourtServiceStatusCourtServiceStatusIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .courtServiceStatus(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCourtSystemQueryOptions(
  options?: Parameters<typeof client.masterData.courtSystem.get>[0],
) {
  return {
    queryKey: getMasterDataCourtSystemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.courtSystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCourtSystemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.courtSystem.get({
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

export function getMasterDataCourtSystemCourtSystemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtSystem>[0]>,
) {
  return ['masterData', '/masterData/courtSystem/{courtSystemId}', toValue(params)] as const
}

export function getMasterDataCourtSystemCourtSystemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtSystem>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtSystemCourtSystemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .courtSystem(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtSystem>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtSystemCourtSystemIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCourtSystemCourtSystemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .courtSystem(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataCourtTypeQueryOptions(
  options?: Parameters<typeof client.masterData.courtType.get>[0],
) {
  return {
    queryKey: getMasterDataCourtTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.courtType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.courtType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.courtType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataCourtTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.courtType.get({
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

export function getMasterDataCourtTypeCourtTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtType>[0]>,
) {
  return ['masterData', '/masterData/courtType/{courtTypeId}', toValue(params)] as const
}

export function getMasterDataCourtTypeCourtTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtType>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataCourtTypeCourtTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .courtType(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.courtType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataCourtTypeCourtTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataCourtTypeCourtTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .courtType(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataJudgeTypeQueryOptions(
  options?: Parameters<typeof client.masterData.judgeType.get>[0],
) {
  return {
    queryKey: getMasterDataJudgeTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.judgeType.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.judgeType.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataJudgeTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.judgeType.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataJudgeTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.judgeType.get({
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

export function getMasterDataJudgeTypeJudgeTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.judgeType>[0]>,
) {
  return ['masterData', '/masterData/judgeType/{judgeTypeId}', toValue(params)] as const
}

export function getMasterDataJudgeTypeJudgeTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.judgeType>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataJudgeTypeJudgeTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .judgeType(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.judgeType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataJudgeTypeJudgeTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataJudgeTypeJudgeTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .judgeType(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataJurisdictionGeoQueryOptions(
  options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0],
) {
  return {
    queryKey: getMasterDataJurisdictionGeoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.jurisdictionGeo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataJurisdictionGeoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataJurisdictionGeoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.jurisdictionGeo.get({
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

export function getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.jurisdictionGeo>[0]>,
) {
  return ['masterData', '/masterData/jurisdictionGeo/{jurisdictionGeoId}', toValue(params)] as const
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.jurisdictionGeo>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .jurisdictionGeo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.jurisdictionGeo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataJurisdictionGeoJurisdictionGeoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .jurisdictionGeo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.jurisdictionGeo>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'masterData',
    '/masterData/jurisdictionGeo/{jurisdictionGeoId}/courts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.jurisdictionGeo>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .jurisdictionGeo(toValue(params))
        .courts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.jurisdictionGeo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMasterDataJurisdictionGeoJurisdictionGeoIdCourtsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .jurisdictionGeo(toValue(params))
          .courts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataPartyRoleQueryOptions(
  options?: Parameters<typeof client.masterData.partyRole.get>[0],
) {
  return {
    queryKey: getMasterDataPartyRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.partyRole.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.partyRole.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataPartyRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataPartyRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.partyRole.get({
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

export function getMasterDataPartyRolePartyRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.partyRole>[0]>,
) {
  return ['masterData', '/masterData/partyRole/{partyRoleId}', toValue(params)] as const
}

export function getMasterDataPartyRolePartyRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.partyRole>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataPartyRolePartyRoleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .partyRole(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.partyRole>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataPartyRolePartyRoleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataPartyRolePartyRoleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .partyRole(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMasterDataPartyRoleGroupQueryOptions(
  options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0],
) {
  return {
    queryKey: getMasterDataPartyRoleGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData.partyRoleGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataPartyRoleGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMasterDataPartyRoleGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData.partyRoleGroup.get({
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

export function getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.partyRoleGroup>[0]>,
) {
  return ['masterData', '/masterData/partyRoleGroup/{partyRoleGroupId}', toValue(params)] as const
}

export function getMasterDataPartyRoleGroupPartyRoleGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.partyRoleGroup>[0]>,
  options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0],
) {
  return {
    queryKey: computed(() => getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.masterData
        .partyRoleGroup(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.masterData.partyRoleGroup>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMasterDataPartyRoleGroupPartyRoleGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.masterData
          .partyRoleGroup(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
) {
  return ['normAttorney', '/normAttorney/{normAttorneyId}', toValue(params)] as const
}

export function getNormAttorneyNormAttorneyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormAttorneyNormAttorneyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normAttorney(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormAttorneyNormAttorneyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNormAttorneyNormAttorneyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normAttorney(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/associatedNormJudges',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normAttorney(toValue(params))
        .associatedNormJudges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormAttorneyNormAttorneyIdAssociatedNormJudgesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normAttorney(toValue(params))
          .associatedNormJudges.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/associatedNormLawFirms',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normAttorney(toValue(params))
        .associatedNormLawFirms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormAttorneyNormAttorneyIdAssociatedNormLawFirmsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normAttorney(toValue(params))
          .associatedNormLawFirms.get({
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

export function getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/associatedNormParties',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normAttorney(toValue(params))
        .associatedNormParties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormAttorneyNormAttorneyIdAssociatedNormPartiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normAttorney(toValue(params))
          .associatedNormParties.get({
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

export function getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<
    ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorney',
    '/normAttorney/{normAttorneyId}/caseCountAnalyticsByOpposingNormAttorney',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: Parameters<
    ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normAttorney(toValue(params))
        .caseCountAnalyticsByOpposingNormAttorney.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorney>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normAttorney(toValue(params))
          .caseCountAnalyticsByOpposingNormAttorney.get({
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

export function getNormAttorneySearchQueryKey(
  options?: Parameters<typeof client.normAttorneySearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normAttorneySearch', '/normAttorneySearch', keyArgs] as const
}

export function getNormAttorneySearchQueryOptions(
  options?: Parameters<typeof client.normAttorneySearch.get>[0],
) {
  return {
    queryKey: getNormAttorneySearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.normAttorneySearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.normAttorneySearch.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormAttorneySearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normAttorneySearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNormAttorneySearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.normAttorneySearch.get({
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

export function getNormAttorneySearchNormAttorneySearchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorneySearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normAttorneySearch',
    '/normAttorneySearch/{normAttorneySearchId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormAttorneySearchNormAttorneySearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorneySearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormAttorneySearchNormAttorneySearchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normAttorneySearch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normAttorneySearch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormAttorneySearchNormAttorneySearchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormAttorneySearchNormAttorneySearchIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normAttorneySearch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormJudgeNormJudgeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
) {
  return ['normJudge', '/normJudge/{normJudgeId}', toValue(params)] as const
}

export function getNormJudgeNormJudgeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormJudgeNormJudgeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normJudge(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNormJudgeNormJudgeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormJudgeNormJudgeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNormJudgeNormJudgeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normJudge(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normJudge',
    '/normJudge/{normJudgeId}/associatedNormAttorneys',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normJudge(toValue(params))
        .associatedNormAttorneys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormJudgeNormJudgeIdAssociatedNormAttorneysQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normJudge(toValue(params))
          .associatedNormAttorneys.get({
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

export function getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normJudge',
    '/normJudge/{normJudgeId}/associatedNormLawFirms',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normJudge(toValue(params))
        .associatedNormLawFirms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormJudgeNormJudgeIdAssociatedNormLawFirmsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normJudge(toValue(params))
          .associatedNormLawFirms.get({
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

export function getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normJudge',
    '/normJudge/{normJudgeId}/associatedNormParties',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormJudgeNormJudgeIdAssociatedNormPartiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0],
) {
  return {
    queryKey: computed(() => getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normJudge(toValue(params))
        .associatedNormParties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normJudge>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormJudgeNormJudgeIdAssociatedNormPartiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normJudge(toValue(params))
          .associatedNormParties.get({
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

export function getNormJudgeSearchQueryKey(
  options?: Parameters<typeof client.normJudgeSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudgeSearch', '/normJudgeSearch', keyArgs] as const
}

export function getNormJudgeSearchQueryOptions(
  options?: Parameters<typeof client.normJudgeSearch.get>[0],
) {
  return {
    queryKey: getNormJudgeSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.normJudgeSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNormJudgeSearch<
  TData = Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
          ReturnType<typeof getNormJudgeSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normJudgeSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNormJudgeSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.normJudgeSearch.get({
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

export function getNormJudgeSearchNormJudgeSearchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudgeSearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normJudgeSearch',
    '/normJudgeSearch/{normJudgeSearchId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormJudgeSearchNormJudgeSearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normJudgeSearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormJudgeSearchNormJudgeSearchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normJudgeSearch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normJudgeSearch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormJudgeSearchNormJudgeSearchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNormJudgeSearchNormJudgeSearchIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normJudgeSearch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
) {
  return ['normLawFirm', '/normLawFirm/{normLawFirmId}', toValue(params)] as const
}

export function getNormLawFirmNormLawFirmIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormLawFirmNormLawFirmIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normLawFirm(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormLawFirmNormLawFirmIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNormLawFirmNormLawFirmIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normLawFirm(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/associatedNormAttorneys',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normLawFirm(toValue(params))
        .associatedNormAttorneys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormLawFirmNormLawFirmIdAssociatedNormAttorneysQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normLawFirm(toValue(params))
          .associatedNormAttorneys.get({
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

export function getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/associatedNormJudges',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normLawFirm(toValue(params))
        .associatedNormJudges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormLawFirmNormLawFirmIdAssociatedNormJudgesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normLawFirm(toValue(params))
          .associatedNormJudges.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/associatedNormParties',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normLawFirm(toValue(params))
        .associatedNormParties.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormLawFirmNormLawFirmIdAssociatedNormPartiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normLawFirm(toValue(params))
          .associatedNormParties.get({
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

export function getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<
    ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirm',
    '/normLawFirm/{normLawFirmId}/caseCountAnalyticsByOpposingNormLawFirm',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: Parameters<
    ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normLawFirm(toValue(params))
        .caseCountAnalyticsByOpposingNormLawFirm.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirm>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normLawFirm(toValue(params))
          .caseCountAnalyticsByOpposingNormLawFirm.get({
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

export function getNormLawFirmSearchQueryKey(
  options?: Parameters<typeof client.normLawFirmSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normLawFirmSearch', '/normLawFirmSearch', keyArgs] as const
}

export function getNormLawFirmSearchQueryOptions(
  options?: Parameters<typeof client.normLawFirmSearch.get>[0],
) {
  return {
    queryKey: getNormLawFirmSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.normLawFirmSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.normLawFirmSearch.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormLawFirmSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normLawFirmSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNormLawFirmSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.normLawFirmSearch.get({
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

export function getNormLawFirmSearchNormLawFirmSearchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirmSearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normLawFirmSearch',
    '/normLawFirmSearch/{normLawFirmSearchId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormLawFirmSearchNormLawFirmSearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirmSearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormLawFirmSearchNormLawFirmSearchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normLawFirmSearch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normLawFirmSearch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormLawFirmSearchNormLawFirmSearchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormLawFirmSearchNormLawFirmSearchIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normLawFirmSearch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
) {
  return ['normParty', '/normParty/{normPartyId}', toValue(params)] as const
}

export function getNormPartyNormPartyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options?: Parameters<ReturnType<typeof client.normParty>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormPartyNormPartyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normParty(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNormPartyNormPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormPartyNormPartyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNormPartyNormPartyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normParty(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normParty',
    '/normParty/{normPartyId}/associatedNormAttorneys',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormPartyNormPartyIdAssociatedNormAttorneysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normParty(toValue(params))
        .associatedNormAttorneys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormPartyNormPartyIdAssociatedNormAttorneysQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normParty(toValue(params))
          .associatedNormAttorneys.get({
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

export function getNormPartyNormPartyIdAssociatedNormJudgesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normParty',
    '/normParty/{normPartyId}/associatedNormJudges',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormPartyNormPartyIdAssociatedNormJudgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0],
) {
  return {
    queryKey: computed(() => getNormPartyNormPartyIdAssociatedNormJudgesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normParty(toValue(params))
        .associatedNormJudges.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormPartyNormPartyIdAssociatedNormJudgesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormPartyNormPartyIdAssociatedNormJudgesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normParty(toValue(params))
          .associatedNormJudges.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normParty',
    '/normParty/{normPartyId}/associatedNormLawFirms',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormPartyNormPartyIdAssociatedNormLawFirmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normParty(toValue(params))
        .associatedNormLawFirms.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormPartyNormPartyIdAssociatedNormLawFirmsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normParty(toValue(params))
          .associatedNormLawFirms.get({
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

export function getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<
    ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normParty',
    '/normParty/{normPartyId}/caseCountAnalyticsByOpposingNormParty',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: Parameters<
    ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normParty(toValue(params))
        .caseCountAnalyticsByOpposingNormParty.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normParty>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normParty(toValue(params))
          .caseCountAnalyticsByOpposingNormParty.get({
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

export function getNormPartySearchQueryKey(
  options?: Parameters<typeof client.normPartySearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normPartySearch', '/normPartySearch', keyArgs] as const
}

export function getNormPartySearchQueryOptions(
  options?: Parameters<typeof client.normPartySearch.get>[0],
) {
  return {
    queryKey: getNormPartySearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.normPartySearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNormPartySearch<
  TData = Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
          ReturnType<typeof getNormPartySearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.normPartySearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNormPartySearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.normPartySearch.get({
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

export function getNormPartySearchNormPartySearchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.normPartySearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'normPartySearch',
    '/normPartySearch/{normPartySearchId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNormPartySearchNormPartySearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.normPartySearch>[0]>,
  options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0],
) {
  return {
    queryKey: computed(() => getNormPartySearchNormPartySearchIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .normPartySearch(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.normPartySearch>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNormPartySearchNormPartySearchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNormPartySearchNormPartySearchIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .normPartySearch(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getPacerImportCaseByCourtUsingCaseNumberQueryOptions(
  options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0],
) {
  return {
    queryKey: getPacerImportCaseByCourtUsingCaseNumberQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacer.importCaseByCourtUsingCaseNumber.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerImportCaseByCourtUsingCaseNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerImportCaseByCourtUsingCaseNumberQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacer.importCaseByCourtUsingCaseNumber.get({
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

export function getPacerCaseLocatorCaseSearchAllCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/allCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchAllCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorCaseSearchAllCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.allCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorCaseSearchAllCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorCaseSearchAllCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.caseSearch.allCourts.get({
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

export function getPacerCaseLocatorCaseSearchAppealCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/appealCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchAppealCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorCaseSearchAppealCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.appealCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorCaseSearchAppealCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorCaseSearchAppealCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.caseSearch.appealCourts.get({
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

export function getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/bankruptcyCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.bankruptcyCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorCaseSearchBankruptcyCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.caseSearch.bankruptcyCourts.get({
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

export function getPacerCaseLocatorCaseSearchCivilCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/civilCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchCivilCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorCaseSearchCivilCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.civilCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorCaseSearchCivilCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorCaseSearchCivilCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.caseSearch.civilCourts.get({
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

export function getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/criminalCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchCriminalCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.criminalCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorCaseSearchCriminalCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.caseSearch.criminalCourts.get({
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

export function getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/multiDistrictCourts', keyArgs] as const
}

export function getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.caseSearch.multiDistrictCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorCaseSearchMultiDistrictCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.caseSearch.multiDistrictCourts.get({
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

export function getPacerCaseLocatorPartySearchAllCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/allCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchAllCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorPartySearchAllCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.allCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorPartySearchAllCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorPartySearchAllCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.partySearch.allCourts.get({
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

export function getPacerCaseLocatorPartySearchAppealCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/appealCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchAppealCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorPartySearchAppealCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.appealCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorPartySearchAppealCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorPartySearchAppealCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.partySearch.appealCourts.get({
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

export function getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/bankruptcyCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchBankruptcyCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.bankruptcyCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorPartySearchBankruptcyCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.partySearch.bankruptcyCourts.get({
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

export function getPacerCaseLocatorPartySearchCivilCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/civilCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchCivilCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorPartySearchCivilCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.civilCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorPartySearchCivilCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorPartySearchCivilCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.partySearch.civilCourts.get({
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

export function getPacerCaseLocatorPartySearchCriminalCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/criminalCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchCriminalCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorPartySearchCriminalCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.criminalCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorPartySearchCriminalCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorPartySearchCriminalCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.partySearch.criminalCourts.get({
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

export function getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/multiDistrictCourts', keyArgs] as const
}

export function getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryOptions(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0],
) {
  return {
    queryKey: getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCaseLocator.partySearch.multiDistrictCourts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getPacerCaseLocatorPartySearchMultiDistrictCourtsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCaseLocator.partySearch.multiDistrictCourts.get({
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

export function getPacerCredentialQueryKey(
  options?: Parameters<typeof client.pacerCredential.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCredential', '/pacerCredential', keyArgs] as const
}

export function getPacerCredentialQueryOptions(
  options?: Parameters<typeof client.pacerCredential.get>[0],
) {
  return {
    queryKey: getPacerCredentialQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pacerCredential.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePacerCredential<
  TData = Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
          ReturnType<typeof getPacerCredentialQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pacerCredential.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPacerCredentialQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pacerCredential.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pacerCredential.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pacerCredential.put>[0]
            options?: Parameters<typeof client.pacerCredential.put>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.pacerCredential>[0]>,
) {
  return ['pacerCredential', '/pacerCredential/{pacerUserId}', toValue(params)] as const
}

export function getPacerCredentialPacerUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pacerCredential>[0]>,
  options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0],
) {
  return {
    queryKey: computed(() => getPacerCredentialPacerUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pacerCredential(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pacerCredential>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPacerCredentialPacerUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPacerCredentialPacerUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pacerCredential(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.pacerCredential>[0]>) {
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
      const { data, error } = await client.pacerCredential(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.pacerCredential>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPartyPartyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.party>[0]>,
) {
  return ['party', '/party/{partyId}', toValue(params)] as const
}

export function getPartyPartyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.party>[0]>,
  options?: Parameters<ReturnType<typeof client.party>['get']>[0],
) {
  return {
    queryKey: computed(() => getPartyPartyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .party(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePartyPartyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.party>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.party>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPartyPartyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.party>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPartyPartyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .party(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPartyPartyIdAssociatedAttorneysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.party>[0]>,
  options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['party', '/party/{partyId}/associatedAttorneys', toValue(params), keyArgs] as const
}

export function getPartyPartyIdAssociatedAttorneysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.party>[0]>,
  options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0],
) {
  return {
    queryKey: computed(() => getPartyPartyIdAssociatedAttorneysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .party(toValue(params))
        .associatedAttorneys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.party>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPartyPartyIdAssociatedAttorneysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPartyPartyIdAssociatedAttorneysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .party(toValue(params))
          .associatedAttorneys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
