import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAttorneyAttorneyIdKey(params: Parameters<typeof client.attorney>[0]) {
  return ['attorney', '/attorney/{attorneyId}', params] as const
}

export function useGetAttorneyAttorneyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attorney>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttorneyAttorneyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attorney(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttorneyAttorneyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attorney>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttorneyAttorneyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attorney(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttorneyAttorneyIdAssociatedPartiesKey(
  params: Parameters<typeof client.attorney>[0],
  options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attorney', '/attorney/{attorneyId}/associatedParties', params, keyArgs] as const
}

export function useGetAttorneyAttorneyIdAssociatedParties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttorneyAttorneyIdAssociatedPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attorney(params).associatedParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttorneyAttorneyIdAssociatedParties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attorney>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.attorney>['associatedParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttorneyAttorneyIdAssociatedPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attorney>['associatedParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attorney(params).associatedParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBillingCycleUsageBillingCycleKey(
  params: Parameters<typeof client.billingCycleUsage>[0],
) {
  return ['billingCycleUsage', '/billingCycleUsage/{billingCycle}', params] as const
}

export function useGetBillingCycleUsageBillingCycle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billingCycleUsage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingCycleUsageBillingCycleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billingCycleUsage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingCycleUsageBillingCycle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billingCycleUsage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billingCycleUsage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingCycleUsageBillingCycleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billingCycleUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billingCycleUsage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBillingCyclesKey() {
  return ['billingCycles', '/billingCycles'] as const
}

export function useGetBillingCycles<
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billingCycles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillingCyclesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billingCycles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingCycles<
  TError = Exclude<Awaited<ReturnType<typeof client.billingCycles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billingCycles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillingCyclesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.billingCycles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billingCycles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCallbacksKey(options?: Parameters<typeof client.callbacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['callbacks', '/callbacks', keyArgs] as const
}

export function useGetCallbacks<
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.callbacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallbacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.callbacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallbacks<
  TError = Exclude<Awaited<ReturnType<typeof client.callbacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.callbacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallbacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.callbacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.callbacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdKey(params: Parameters<typeof client.case>[0]) {
  return ['case', '/case/{caseId}', params] as const
}

export function useGetCaseCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCaseCaseIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCaseCaseIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.case>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdAttorneysKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/attorneys', params, keyArgs] as const
}

export function useGetCaseCaseIdAttorneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).attorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdAttorneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['attorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['attorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).attorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdDocketEntriesKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries', params, keyArgs] as const
}

export function useGetCaseCaseIdDocketEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocketEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).docketEntries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdDocketEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['docketEntries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocketEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['docketEntries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).docketEntries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdDocketEntriesPrimaryDocumentsKey(
  params: Parameters<typeof client.case>[0],
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries/primaryDocuments', params, keyArgs] as const
}

export function useGetCaseCaseIdDocketEntriesPrimaryDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocketEntriesPrimaryDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .case(params)
          .docketEntries.primaryDocuments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdDocketEntriesPrimaryDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocketEntriesPrimaryDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['primaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .case(params)
          .docketEntries.primaryDocuments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdDocketEntriesSecondaryDocumentsKey(
  params: Parameters<typeof client.case>[0],
  options: Parameters<
    ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/docketEntries/secondaryDocuments', params, keyArgs] as const
}

export function useGetCaseCaseIdDocketEntriesSecondaryDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocketEntriesSecondaryDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .case(params)
          .docketEntries.secondaryDocuments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdDocketEntriesSecondaryDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocketEntriesSecondaryDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.case>['docketEntries']['secondaryDocuments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .case(params)
          .docketEntries.secondaryDocuments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdDocumentsKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/documents', params, keyArgs] as const
}

export function useGetCaseCaseIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdHearingsKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/hearings', params, keyArgs] as const
}

export function useGetCaseCaseIdHearings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdHearingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).hearings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdHearings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['hearings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdHearingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['hearings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).hearings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdJudgesKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/judges', params, keyArgs] as const
}

export function useGetCaseCaseIdJudges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).judges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdJudges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['judges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['judges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).judges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdPartiesKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/parties', params, keyArgs] as const
}

export function useGetCaseCaseIdParties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).parties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdParties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['parties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['parties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).parties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCaseIdRelatedCasesKey(
  params: Parameters<typeof client.case>[0],
  options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['case', '/case/{caseId}/relatedCases', params, keyArgs] as const
}

export function useGetCaseCaseIdRelatedCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdRelatedCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).relatedCases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCaseIdRelatedCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.case>['relatedCases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCaseIdRelatedCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.case>['relatedCases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.case(params).relatedCases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByAreaOfLawKey(
  options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByAreaOfLaw', '/caseCountAnalyticsByAreaOfLaw', keyArgs] as const
}

export function useGetCaseCountAnalyticsByAreaOfLaw<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByAreaOfLawKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByAreaOfLaw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByAreaOfLaw<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByAreaOfLaw.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByAreaOfLawKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByAreaOfLaw.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByAreaOfLaw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCaseClassKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCaseClass', '/caseCountAnalyticsByCaseClass', keyArgs] as const
}

export function useGetCaseCountAnalyticsByCaseClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCaseClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCaseFiledDateKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByCaseFiledDate',
    '/caseCountAnalyticsByCaseFiledDate',
    keyArgs,
  ] as const
}

export function useGetCaseCountAnalyticsByCaseFiledDate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseFiledDateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseFiledDate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCaseFiledDate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseFiledDate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseFiledDateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseFiledDate.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseFiledDate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCaseTypeKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCaseType', '/caseCountAnalyticsByCaseType', keyArgs] as const
}

export function useGetCaseCountAnalyticsByCaseType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCaseType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCaseTypeGroupKey(
  options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByCaseTypeGroup',
    '/caseCountAnalyticsByCaseTypeGroup',
    keyArgs,
  ] as const
}

export function useGetCaseCountAnalyticsByCaseTypeGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseTypeGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseTypeGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCaseTypeGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCaseTypeGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCaseTypeGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCaseTypeGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCaseTypeGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCourtKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourt', '/caseCountAnalyticsByCourt', keyArgs] as const
}

export function useGetCaseCountAnalyticsByCourt<
  TError = Exclude<Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCourt<
  TError = Exclude<Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourt.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourt.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCourtLocationKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByCourtLocation',
    '/caseCountAnalyticsByCourtLocation',
    keyArgs,
  ] as const
}

export function useGetCaseCountAnalyticsByCourtLocation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtLocationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourtLocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCourtLocation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourtLocation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtLocationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtLocation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourtLocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCourtSystemKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourtSystem', '/caseCountAnalyticsByCourtSystem', keyArgs] as const
}

export function useGetCaseCountAnalyticsByCourtSystem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtSystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourtSystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCourtSystem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourtSystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtSystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtSystem.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourtSystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByCourtTypeKey(
  options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByCourtType', '/caseCountAnalyticsByCourtType', keyArgs] as const
}

export function useGetCaseCountAnalyticsByCourtType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourtType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByCourtType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByCourtType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByCourtTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByCourtType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByCourtType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByJurisdictionGeoKey(
  options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByJurisdictionGeo',
    '/caseCountAnalyticsByJurisdictionGeo',
    keyArgs,
  ] as const
}

export function useGetCaseCountAnalyticsByJurisdictionGeo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByJurisdictionGeoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByJurisdictionGeo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByJurisdictionGeo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByJurisdictionGeo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByJurisdictionGeoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByJurisdictionGeo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByJurisdictionGeo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByNormAttorneyKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormAttorney', '/caseCountAnalyticsByNormAttorney', keyArgs] as const
}

export function useGetCaseCountAnalyticsByNormAttorney<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormAttorneyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormAttorney.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByNormAttorney<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormAttorney.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormAttorneyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormAttorney.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormAttorney.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByNormJudgeKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormJudge', '/caseCountAnalyticsByNormJudge', keyArgs] as const
}

export function useGetCaseCountAnalyticsByNormJudge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormJudgeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormJudge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByNormJudge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormJudge.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormJudgeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormJudge.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormJudge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByNormLawFirmKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormLawFirm', '/caseCountAnalyticsByNormLawFirm', keyArgs] as const
}

export function useGetCaseCountAnalyticsByNormLawFirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormLawFirmKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormLawFirm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByNormLawFirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormLawFirm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormLawFirmKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormLawFirm.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormLawFirm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByNormPartyKey(
  options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByNormParty', '/caseCountAnalyticsByNormParty', keyArgs] as const
}

export function useGetCaseCountAnalyticsByNormParty<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormPartyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormParty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByNormParty<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByNormParty.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByNormPartyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByNormParty.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByNormParty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByPartyRoleKey(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseCountAnalyticsByPartyRole', '/caseCountAnalyticsByPartyRole', keyArgs] as const
}

export function useGetCaseCountAnalyticsByPartyRole<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByPartyRoleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByPartyRole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByPartyRole<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByPartyRole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByPartyRoleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRole.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByPartyRole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseCountAnalyticsByPartyRoleGroupKey(
  options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'caseCountAnalyticsByPartyRoleGroup',
    '/caseCountAnalyticsByPartyRoleGroup',
    keyArgs,
  ] as const
}

export function useGetCaseCountAnalyticsByPartyRoleGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByPartyRoleGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByPartyRoleGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseCountAnalyticsByPartyRoleGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseCountAnalyticsByPartyRoleGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseCountAnalyticsByPartyRoleGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseCountAnalyticsByPartyRoleGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseCountAnalyticsByPartyRoleGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseDocumentCaseDocumentIdKey(
  params: Parameters<typeof client.caseDocument>[0],
) {
  return ['caseDocument', '/caseDocument/{caseDocumentId}', params] as const
}

export function useGetCaseDocumentCaseDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentCaseDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocument(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseDocumentCaseDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocument>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseDocument>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentCaseDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocument>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocument(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseDocumentDownloadCaseDocumentIdKey(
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

export function useGetCaseDocumentDownloadCaseDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentDownload>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentDownloadCaseDocumentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocumentDownload(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseDocumentDownloadCaseDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentDownload>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseDocumentDownload>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentDownloadCaseDocumentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentDownload>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocumentDownload(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCaseDocumentOrderKey() {
  return ['caseDocumentOrder', '/caseDocumentOrder', 'PUT'] as const
}

export function usePutCaseDocumentOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.caseDocumentOrder.put>[0]
      options?: Parameters<typeof client.caseDocumentOrder.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCaseDocumentOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.caseDocumentOrder.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.caseDocumentOrder.put>[0]
        options?: Parameters<typeof client.caseDocumentOrder.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.caseDocumentOrder.put>[0]
            options?: Parameters<typeof client.caseDocumentOrder.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.caseDocumentOrder.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCaseDocumentOrderCallbacksKey(
  options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseDocumentOrder', '/caseDocumentOrder/callbacks', keyArgs] as const
}

export function useGetCaseDocumentOrderCallbacks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentOrderCallbacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocumentOrder.callbacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseDocumentOrderCallbacks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseDocumentOrder.callbacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentOrderCallbacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.caseDocumentOrder.callbacks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocumentOrder.callbacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdKey(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
) {
  return [
    'caseDocumentOrder',
    '/caseDocumentOrder/callbacks/{caseDocumentOrderCallbackId}',
    params,
  ] as const
}

export function useGetCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocumentOrder.callbacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseDocumentOrder.callbacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseDocumentOrderCallbacksCaseDocumentOrderCallbackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseDocumentOrder.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseDocumentOrder.callbacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseExportCallbacksKey(
  options?: Parameters<typeof client.caseExport.callbacks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseExport', '/caseExport/callbacks', keyArgs] as const
}

export function useGetCaseExportCallbacks<
  TError = Exclude<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseExport.callbacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseExportCallbacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseExport.callbacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseExportCallbacks<
  TError = Exclude<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseExport.callbacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseExportCallbacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.caseExport.callbacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseExport.callbacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseExportCallbacksCaseExportCallbackIdKey(
  params: Parameters<typeof client.caseExport.callbacks>[0],
) {
  return ['caseExport', '/caseExport/callbacks/{caseExportCallbackId}', params] as const
}

export function useGetCaseExportCallbacksCaseExportCallbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseExport.callbacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseExportCallbacksCaseExportCallbackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseExport.callbacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseExportCallbacksCaseExportCallbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseExport.callbacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseExport.callbacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseExportCallbacksCaseExportCallbackIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport.callbacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseExport.callbacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseExportCaseIdKey(params: Parameters<typeof client.caseExport>[0]) {
  return ['caseExport', '/caseExport/{caseId}', params] as const
}

export function useGetCaseExportCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseExport>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseExportCaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseExport(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseExportCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseExport>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseExport>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseExportCaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseExport>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseExport(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseSearchKey(options: Parameters<typeof client.caseSearch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseSearch', '/caseSearch', keyArgs] as const
}

export function useGetCaseSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseSearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseSearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.caseSearch.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.caseSearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.caseSearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseSearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseSearchCaseSearchIdKey(
  params: Parameters<typeof client.caseSearch>[0],
  options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseSearch', '/caseSearch/{caseSearchId}', params, keyArgs] as const
}

export function useGetCaseSearchCaseSearchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseSearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseSearchCaseSearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseSearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseSearchCaseSearchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseSearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseSearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseSearchCaseSearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseSearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCaseTrackKey() {
  return ['caseTrack', '/caseTrack', 'PUT'] as const
}

export function usePutCaseTrack<
  TError = Exclude<Awaited<ReturnType<typeof client.caseTrack.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseTrack.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.caseTrack.put>[0]
      options?: Parameters<typeof client.caseTrack.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCaseTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.caseTrack.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.caseTrack.put>[0]
        options?: Parameters<typeof client.caseTrack.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.caseTrack.put>[0]
            options?: Parameters<typeof client.caseTrack.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.caseTrack.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCaseTrackCaseIdKey(params: Parameters<typeof client.caseTrack>[0]) {
  return ['caseTrack', '/caseTrack/{caseId}', params] as const
}

export function useGetCaseTrackCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseTrackCaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseTrack(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseTrackCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseTrack>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseTrackCaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseTrack>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseTrack(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCaseTrackCaseIdKey() {
  return ['caseTrack', '/caseTrack/{caseId}', 'DELETE'] as const
}

export function useDeleteCaseTrackCaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.caseTrack>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCaseTrackCaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseTrack>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.caseTrack>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.caseTrack(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCaseTracksKey(options?: Parameters<typeof client.caseTracks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseTracks', '/caseTracks', keyArgs] as const
}

export function useGetCaseTracks<
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseTracks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseTracksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseTracks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseTracks<
  TError = Exclude<Awaited<ReturnType<typeof client.caseTracks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseTracks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseTracksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.caseTracks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseTracks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCaseUpdateKey() {
  return ['caseUpdate', '/caseUpdate', 'PUT'] as const
}

export function usePutCaseUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdate.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseUpdate.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.caseUpdate.put>[0]
      options?: Parameters<typeof client.caseUpdate.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCaseUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.caseUpdate.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.caseUpdate.put>[0]
        options?: Parameters<typeof client.caseUpdate.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.caseUpdate.put>[0]
            options?: Parameters<typeof client.caseUpdate.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.caseUpdate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCaseUpdateCaseIdKey(params: Parameters<typeof client.caseUpdate>[0]) {
  return ['caseUpdate', '/caseUpdate/{caseId}', params] as const
}

export function useGetCaseUpdateCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseUpdate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseUpdateCaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseUpdate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseUpdateCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.caseUpdate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.caseUpdate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseUpdateCaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.caseUpdate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseUpdate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCaseUpdatesKey(options?: Parameters<typeof client.caseUpdates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['caseUpdates', '/caseUpdates', keyArgs] as const
}

export function useGetCaseUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseUpdates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseUpdates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCaseUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.caseUpdates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.caseUpdates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCaseUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.caseUpdates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.caseUpdates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCourtCoverageCourtIdKey(params: Parameters<typeof client.courtCoverage>[0]) {
  return ['courtCoverage', '/courtCoverage/{courtId}', params] as const
}

export function useGetCourtCoverageCourtId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courtCoverage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCourtCoverageCourtIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courtCoverage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCourtCoverageCourtId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courtCoverage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courtCoverage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCourtCoverageCourtIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courtCoverage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courtCoverage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDailyUsageDateKey(params: Parameters<typeof client.dailyUsage>[0]) {
  return ['dailyUsage', '/dailyUsage/{date}', params] as const
}

export function useGetDailyUsageDate<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dailyUsage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDailyUsageDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dailyUsage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDailyUsageDate<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dailyUsage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dailyUsage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDailyUsageDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dailyUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dailyUsage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGenerateNewTokenKey() {
  return ['generateNewToken', '/generateNewToken', 'POST'] as const
}

export function usePostGenerateNewToken<
  TError = Exclude<Awaited<ReturnType<typeof client.generateNewToken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.generateNewToken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.generateNewToken.post>[0]
      options?: Parameters<typeof client.generateNewToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateNewTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.generateNewToken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.generateNewToken.post>[0]
        options?: Parameters<typeof client.generateNewToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.generateNewToken.post>[0]
            options?: Parameters<typeof client.generateNewToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.generateNewToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInvalidateAllTokensKey() {
  return ['invalidateAllTokens', '/invalidateAllTokens', 'PUT'] as const
}

export function usePutInvalidateAllTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invalidateAllTokens.put>[0]
      options?: Parameters<typeof client.invalidateAllTokens.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvalidateAllTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invalidateAllTokens.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invalidateAllTokens.put>[0]
        options?: Parameters<typeof client.invalidateAllTokens.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invalidateAllTokens.put>[0]
            options?: Parameters<typeof client.invalidateAllTokens.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.invalidateAllTokens.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInvalidateTokenKey() {
  return ['invalidateToken', '/invalidateToken', 'PUT'] as const
}

export function usePutInvalidateToken<
  TError = Exclude<Awaited<ReturnType<typeof client.invalidateToken.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invalidateToken.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invalidateToken.put>[0]
      options?: Parameters<typeof client.invalidateToken.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvalidateTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invalidateToken.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invalidateToken.put>[0]
        options?: Parameters<typeof client.invalidateToken.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invalidateToken.put>[0]
            options?: Parameters<typeof client.invalidateToken.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.invalidateToken.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJudgeJudgeIdKey(params: Parameters<typeof client.judge>[0]) {
  return ['judge', '/judge/{judgeId}', params] as const
}

export function useGetJudgeJudgeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.judge>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.judge>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJudgeJudgeIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.judge(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJudgeJudgeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.judge>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.judge>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJudgeJudgeIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.judge>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.judge(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutListAllTokenIdsKey() {
  return ['listAllTokenIds', '/listAllTokenIds', 'PUT'] as const
}

export function usePutListAllTokenIds<
  TError = Exclude<Awaited<ReturnType<typeof client.listAllTokenIds.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listAllTokenIds.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listAllTokenIds.put>[0]
      options?: Parameters<typeof client.listAllTokenIds.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListAllTokenIdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listAllTokenIds.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listAllTokenIds.put>[0]
        options?: Parameters<typeof client.listAllTokenIds.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listAllTokenIds.put>[0]
            options?: Parameters<typeof client.listAllTokenIds.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.listAllTokenIds.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMasterDataAreaOfLawKey(
  options?: Parameters<typeof client.masterData.areaOfLaw.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/areaOfLaw', keyArgs] as const
}

export function useGetMasterDataAreaOfLaw<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAreaOfLawKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.areaOfLaw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataAreaOfLaw<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.areaOfLaw.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAreaOfLawKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.areaOfLaw.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.areaOfLaw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataAreaOfLawAreaOfLawIdKey(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
) {
  return ['masterData', '/masterData/areaOfLaw/{areaOfLawId}', params] as const
}

export function useGetMasterDataAreaOfLawAreaOfLawId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAreaOfLawAreaOfLawIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.areaOfLaw(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataAreaOfLawAreaOfLawId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.areaOfLaw>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.areaOfLaw>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAreaOfLawAreaOfLawIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.areaOfLaw>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.areaOfLaw(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataAttorneyRepresentationTypeKey(
  options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/attorneyRepresentationType', keyArgs] as const
}

export function useGetMasterDataAttorneyRepresentationType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyRepresentationTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.masterData.attorneyRepresentationType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataAttorneyRepresentationType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.attorneyRepresentationType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyRepresentationTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.attorneyRepresentationType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.masterData.attorneyRepresentationType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdKey(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
) {
  return [
    'masterData',
    '/masterData/attorneyRepresentationType/{attorneyRepresentationTypeId}',
    params,
  ] as const
}

export function useGetMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .attorneyRepresentationType(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyRepresentationType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyRepresentationType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .attorneyRepresentationType(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataAttorneyTypeKey(
  options?: Parameters<typeof client.masterData.attorneyType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/attorneyType', keyArgs] as const
}

export function useGetMasterDataAttorneyType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.attorneyType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.attorneyType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.attorneyType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataAttorneyType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.attorneyType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.attorneyType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.attorneyType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.attorneyType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataAttorneyTypeAttorneyTypeIdKey(
  params: Parameters<typeof client.masterData.attorneyType>[0],
) {
  return ['masterData', '/masterData/attorneyType/{attorneyTypeId}', params] as const
}

export function useGetMasterDataAttorneyTypeAttorneyTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyTypeAttorneyTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.attorneyType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataAttorneyTypeAttorneyTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.attorneyType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.attorneyType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataAttorneyTypeAttorneyTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.attorneyType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.attorneyType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseClassKey(
  options?: Parameters<typeof client.masterData.caseClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseClass', keyArgs] as const
}

export function useGetMasterDataCaseClass<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseClass.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.caseClass.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.caseClass.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseClass<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseClass.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.caseClass.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.caseClass.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseClassCaseClassIdKey(
  params: Parameters<typeof client.masterData.caseClass>[0],
) {
  return ['masterData', '/masterData/caseClass/{caseClassId}', params] as const
}

export function useGetMasterDataCaseClassCaseClassId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseClassCaseClassIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseClass(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseClassCaseClassId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseClassCaseClassIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseClass(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseRelationshipTypeKey(
  options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseRelationshipType', keyArgs] as const
}

export function useGetMasterDataCaseRelationshipType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseRelationshipTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseRelationshipType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseRelationshipType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseRelationshipType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseRelationshipTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseRelationshipType.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseRelationshipType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseRelationshipTypeCaseRelationshipTypeIdKey(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
) {
  return [
    'masterData',
    '/masterData/caseRelationshipType/{caseRelationshipTypeId}',
    params,
  ] as const
}

export function useGetMasterDataCaseRelationshipTypeCaseRelationshipTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseRelationshipTypeCaseRelationshipTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .caseRelationshipType(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseRelationshipTypeCaseRelationshipTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseRelationshipType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseRelationshipType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseRelationshipTypeCaseRelationshipTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseRelationshipType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .caseRelationshipType(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseStatusKey(
  options?: Parameters<typeof client.masterData.caseStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseStatus', keyArgs] as const
}

export function useGetMasterDataCaseStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.caseStatus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseStatusCaseStatusIdKey(
  params: Parameters<typeof client.masterData.caseStatus>[0],
) {
  return ['masterData', '/masterData/caseStatus/{caseStatusId}', params] as const
}

export function useGetMasterDataCaseStatusCaseStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatus>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusCaseStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatus(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseStatusCaseStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatus>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseStatus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusCaseStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatus(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseStatusGroupKey(
  options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseStatusGroup', keyArgs] as const
}

export function useGetMasterDataCaseStatusGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatusGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseStatusGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseStatusGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseStatusGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatusGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseStatusGroupCaseStatusGroupIdKey(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
) {
  return ['masterData', '/masterData/caseStatusGroup/{caseStatusGroupId}', params] as const
}

export function useGetMasterDataCaseStatusGroupCaseStatusGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusGroupCaseStatusGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatusGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseStatusGroupCaseStatusGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseStatusGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseStatusGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseStatusGroupCaseStatusGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseStatusGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseStatusGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseTypeKey(
  options?: Parameters<typeof client.masterData.caseType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseType', keyArgs] as const
}

export function useGetMasterDataCaseType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.caseType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.caseType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.caseType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.caseType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseTypeCaseTypeIdKey(
  params: Parameters<typeof client.masterData.caseType>[0],
) {
  return ['masterData', '/masterData/caseType/{caseTypeId}', params] as const
}

export function useGetMasterDataCaseTypeCaseTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeCaseTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseTypeCaseTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeCaseTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseTypeGroupKey(
  options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/caseTypeGroup', keyArgs] as const
}

export function useGetMasterDataCaseTypeGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseTypeGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseTypeGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.caseTypeGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.caseTypeGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseTypeGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCaseTypeGroupCaseTypeGroupIdKey(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
) {
  return ['masterData', '/masterData/caseTypeGroup/{caseTypeGroupId}', params] as const
}

export function useGetMasterDataCaseTypeGroupCaseTypeGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeGroupCaseTypeGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseTypeGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCaseTypeGroupCaseTypeGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.caseTypeGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.caseTypeGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCaseTypeGroupCaseTypeGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.caseTypeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.caseTypeGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCauseOfActionKey(
  options?: Parameters<typeof client.masterData.causeOfAction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/causeOfAction', keyArgs] as const
}

export function useGetMasterDataCauseOfAction<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.causeOfAction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.causeOfAction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCauseOfAction<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.causeOfAction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.causeOfAction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.causeOfAction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCauseOfActionCauseOfActionIdKey(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
) {
  return ['masterData', '/masterData/causeOfAction/{causeOfActionId}', params] as const
}

export function useGetMasterDataCauseOfActionCauseOfActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionCauseOfActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.causeOfAction(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCauseOfActionCauseOfActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfAction>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.causeOfAction>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionCauseOfActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfAction>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.causeOfAction(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCauseOfActionAdditionalDataKey(
  options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/causeOfActionAdditionalData', keyArgs] as const
}

export function useGetMasterDataCauseOfActionAdditionalData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionAdditionalDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.masterData.causeOfActionAdditionalData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCauseOfActionAdditionalData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.causeOfActionAdditionalData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionAdditionalDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.causeOfActionAdditionalData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.masterData.causeOfActionAdditionalData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdKey(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
) {
  return [
    'masterData',
    '/masterData/causeOfActionAdditionalData/{causeOfActionAdditionalDataId}',
    params,
  ] as const
}

export function useGetMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .causeOfActionAdditionalData(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionAdditionalData>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.masterData.causeOfActionAdditionalData>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .causeOfActionAdditionalData(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCauseOfActionGroupKey(
  options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/causeOfActionGroup', keyArgs] as const
}

export function useGetMasterDataCauseOfActionGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.causeOfActionGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCauseOfActionGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.causeOfActionGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.causeOfActionGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.causeOfActionGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCauseOfActionGroupCauseOfActionGroupIdKey(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
) {
  return ['masterData', '/masterData/causeOfActionGroup/{causeOfActionGroupId}', params] as const
}

export function useGetMasterDataCauseOfActionGroupCauseOfActionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionGroupCauseOfActionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .causeOfActionGroup(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCauseOfActionGroupCauseOfActionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.causeOfActionGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCauseOfActionGroupCauseOfActionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.causeOfActionGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .causeOfActionGroup(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeKey(
  options?: Parameters<typeof client.masterData.charge.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/charge', keyArgs] as const
}

export function useGetMasterDataCharge<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.charge.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.charge.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.charge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCharge<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.charge.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.charge.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.charge.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.charge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeChargeIdKey(
  params: Parameters<typeof client.masterData.charge>[0],
) {
  return ['masterData', '/masterData/charge/{chargeId}', params] as const
}

export function useGetMasterDataChargeChargeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.charge>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeChargeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.charge(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeChargeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.charge>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.charge>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeChargeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.charge>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.charge(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeAdditionalDataKey(
  options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeAdditionalData', keyArgs] as const
}

export function useGetMasterDataChargeAdditionalData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeAdditionalDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeAdditionalData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeAdditionalData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeAdditionalData.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeAdditionalDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeAdditionalData.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeAdditionalData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeAdditionalDataChargeAdditionalDataIdKey(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
) {
  return [
    'masterData',
    '/masterData/chargeAdditionalData/{chargeAdditionalDataId}',
    params,
  ] as const
}

export function useGetMasterDataChargeAdditionalDataChargeAdditionalDataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeAdditionalDataChargeAdditionalDataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .chargeAdditionalData(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeAdditionalDataChargeAdditionalDataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeAdditionalData>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeAdditionalDataChargeAdditionalDataIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeAdditionalData>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .chargeAdditionalData(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeDegreeKey(
  options?: Parameters<typeof client.masterData.chargeDegree.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeDegree', keyArgs] as const
}

export function useGetMasterDataChargeDegree<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeDegree.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeDegreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeDegree.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeDegree<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeDegree.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeDegreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeDegree.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeDegree.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeDegreeChargeDegreeIdKey(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
) {
  return ['masterData', '/masterData/chargeDegree/{chargeDegreeId}', params] as const
}

export function useGetMasterDataChargeDegreeChargeDegreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeDegreeChargeDegreeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeDegree(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeDegreeChargeDegreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeDegree>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeDegree>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeDegreeChargeDegreeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeDegree>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeDegree(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeGroupKey(
  options?: Parameters<typeof client.masterData.chargeGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeGroup', keyArgs] as const
}

export function useGetMasterDataChargeGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeGroupChargeGroupIdKey(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
) {
  return ['masterData', '/masterData/chargeGroup/{chargeGroupId}', params] as const
}

export function useGetMasterDataChargeGroupChargeGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeGroupChargeGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeGroupChargeGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeGroupChargeGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeSeverityKey(
  options?: Parameters<typeof client.masterData.chargeSeverity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/chargeSeverity', keyArgs] as const
}

export function useGetMasterDataChargeSeverity<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeSeverityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeSeverity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeSeverity<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.chargeSeverity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeSeverityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.chargeSeverity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeSeverity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataChargeSeverityChargeSeverityIdKey(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
) {
  return ['masterData', '/masterData/chargeSeverity/{chargeSeverityId}', params] as const
}

export function useGetMasterDataChargeSeverityChargeSeverityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeSeverityChargeSeverityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeSeverity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataChargeSeverityChargeSeverityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.chargeSeverity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.chargeSeverity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataChargeSeverityChargeSeverityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.chargeSeverity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.chargeSeverity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtKey(
  options?: Parameters<typeof client.masterData.court.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court', keyArgs] as const
}

export function useGetMasterDataCourt<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.court.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.court.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourt<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.court.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.court.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.court.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.court.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtCourtIdKey(
  params: Parameters<typeof client.masterData.court>[0],
) {
  return ['masterData', '/masterData/court/{courtId}', params] as const
}

export function useGetMasterDataCourtCourtId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.court(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtCourtId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.court(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtCourtIdAppealCourtsKey(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court/{courtId}/appealCourts', params, keyArgs] as const
}

export function useGetMasterDataCourtCourtIdAppealCourts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdAppealCourtsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .court(params)
          .appealCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtCourtIdAppealCourts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['appealCourts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdAppealCourtsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['appealCourts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .court(params)
          .appealCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtCourtIdCourtLocationsKey(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court/{courtId}/courtLocations', params, keyArgs] as const
}

export function useGetMasterDataCourtCourtIdCourtLocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdCourtLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .court(params)
          .courtLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtCourtIdCourtLocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['courtLocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdCourtLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['courtLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .court(params)
          .courtLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtCourtIdJurisdictionGeoKey(
  params: Parameters<typeof client.masterData.court>[0],
  options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/court/{courtId}/jurisdictionGeo', params, keyArgs] as const
}

export function useGetMasterDataCourtCourtIdJurisdictionGeo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdJurisdictionGeoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .court(params)
          .jurisdictionGeo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtCourtIdJurisdictionGeo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.court>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtCourtIdJurisdictionGeoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.court>['jurisdictionGeo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .court(params)
          .jurisdictionGeo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtLocationKey(
  options?: Parameters<typeof client.masterData.courtLocation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtLocation', keyArgs] as const
}

export function useGetMasterDataCourtLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtLocation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtLocation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtLocationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtLocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtLocation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtLocation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtLocationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.courtLocation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtLocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtLocationCourtLocationIdKey(
  params: Parameters<typeof client.masterData.courtLocation>[0],
) {
  return ['masterData', '/masterData/courtLocation/{courtLocationId}', params] as const
}

export function useGetMasterDataCourtLocationCourtLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtLocationCourtLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtLocation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtLocationCourtLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtLocationCourtLocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtLocation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtLocationCourtLocationIdCourtsKey(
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

export function useGetMasterDataCourtLocationCourtLocationIdCourts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtLocationCourtLocationIdCourtsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .courtLocation(params)
          .courts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtLocationCourtLocationIdCourts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtLocationCourtLocationIdCourtsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtLocation>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .courtLocation(params)
          .courts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtServiceStatusKey(
  options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtServiceStatus', keyArgs] as const
}

export function useGetMasterDataCourtServiceStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtServiceStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtServiceStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtServiceStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtServiceStatus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtServiceStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.courtServiceStatus.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtServiceStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtServiceStatusCourtServiceStatusIdKey(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
) {
  return ['masterData', '/masterData/courtServiceStatus/{courtServiceStatusId}', params] as const
}

export function useGetMasterDataCourtServiceStatusCourtServiceStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtServiceStatusCourtServiceStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .courtServiceStatus(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtServiceStatusCourtServiceStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtServiceStatus>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtServiceStatus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtServiceStatusCourtServiceStatusIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtServiceStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .courtServiceStatus(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtSystemKey(
  options?: Parameters<typeof client.masterData.courtSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtSystem', keyArgs] as const
}

export function useGetMasterDataCourtSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtSystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtSystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtSystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.courtSystem.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtSystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtSystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.courtSystem.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtSystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtSystemCourtSystemIdKey(
  params: Parameters<typeof client.masterData.courtSystem>[0],
) {
  return ['masterData', '/masterData/courtSystem/{courtSystemId}', params] as const
}

export function useGetMasterDataCourtSystemCourtSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtSystem>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtSystemCourtSystemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtSystem(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtSystemCourtSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtSystem>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtSystem>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtSystemCourtSystemIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtSystem>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtSystem(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtTypeKey(
  options?: Parameters<typeof client.masterData.courtType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/courtType', keyArgs] as const
}

export function useGetMasterDataCourtType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.courtType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.courtType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.courtType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.courtType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.courtType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.courtType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataCourtTypeCourtTypeIdKey(
  params: Parameters<typeof client.masterData.courtType>[0],
) {
  return ['masterData', '/masterData/courtType/{courtTypeId}', params] as const
}

export function useGetMasterDataCourtTypeCourtTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtTypeCourtTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataCourtTypeCourtTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.courtType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.courtType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataCourtTypeCourtTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.courtType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.courtType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataJudgeTypeKey(
  options?: Parameters<typeof client.masterData.judgeType.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/judgeType', keyArgs] as const
}

export function useGetMasterDataJudgeType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.judgeType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.judgeType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.judgeType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJudgeTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.judgeType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.judgeType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataJudgeType<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.judgeType.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.judgeType.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.judgeType.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJudgeTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.judgeType.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.judgeType.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataJudgeTypeJudgeTypeIdKey(
  params: Parameters<typeof client.masterData.judgeType>[0],
) {
  return ['masterData', '/masterData/judgeType/{judgeTypeId}', params] as const
}

export function useGetMasterDataJudgeTypeJudgeTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.judgeType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJudgeTypeJudgeTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.judgeType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataJudgeTypeJudgeTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.judgeType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.judgeType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJudgeTypeJudgeTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.judgeType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.judgeType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataJurisdictionGeoKey(
  options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/jurisdictionGeo', keyArgs] as const
}

export function useGetMasterDataJurisdictionGeo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJurisdictionGeoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.jurisdictionGeo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataJurisdictionGeo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.jurisdictionGeo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJurisdictionGeoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.jurisdictionGeo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.jurisdictionGeo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataJurisdictionGeoJurisdictionGeoIdKey(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
) {
  return ['masterData', '/masterData/jurisdictionGeo/{jurisdictionGeoId}', params] as const
}

export function useGetMasterDataJurisdictionGeoJurisdictionGeoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJurisdictionGeoJurisdictionGeoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.jurisdictionGeo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataJurisdictionGeoJurisdictionGeoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJurisdictionGeoJurisdictionGeoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.jurisdictionGeo(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataJurisdictionGeoJurisdictionGeoIdCourtsKey(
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

export function useGetMasterDataJurisdictionGeoJurisdictionGeoIdCourts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJurisdictionGeoJurisdictionGeoIdCourtsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .jurisdictionGeo(params)
          .courts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataJurisdictionGeoJurisdictionGeoIdCourts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.jurisdictionGeo>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataJurisdictionGeoJurisdictionGeoIdCourtsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.jurisdictionGeo>['courts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData
          .jurisdictionGeo(params)
          .courts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataPartyRoleKey(
  options?: Parameters<typeof client.masterData.partyRole.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/partyRole', keyArgs] as const
}

export function useGetMasterDataPartyRole<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRole.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.partyRole.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.partyRole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRoleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.masterData.partyRole.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataPartyRole<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRole.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.masterData.partyRole.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.partyRole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRoleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.masterData.partyRole.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataPartyRolePartyRoleIdKey(
  params: Parameters<typeof client.masterData.partyRole>[0],
) {
  return ['masterData', '/masterData/partyRole/{partyRoleId}', params] as const
}

export function useGetMasterDataPartyRolePartyRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRole>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRolePartyRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRole(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataPartyRolePartyRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRole>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.partyRole>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRolePartyRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRole>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRole(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataPartyRoleGroupKey(
  options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['masterData', '/masterData/partyRoleGroup', keyArgs] as const
}

export function useGetMasterDataPartyRoleGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRoleGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRoleGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataPartyRoleGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.masterData.partyRoleGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRoleGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.masterData.partyRoleGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRoleGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDataPartyRoleGroupPartyRoleGroupIdKey(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
) {
  return ['masterData', '/masterData/partyRoleGroup/{partyRoleGroupId}', params] as const
}

export function useGetMasterDataPartyRoleGroupPartyRoleGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRoleGroupPartyRoleGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRoleGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDataPartyRoleGroupPartyRoleGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.masterData.partyRoleGroup>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.masterData.partyRoleGroup>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDataPartyRoleGroupPartyRoleGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.masterData.partyRoleGroup>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.masterData.partyRoleGroup(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneyNormAttorneyIdKey(
  params: Parameters<typeof client.normAttorney>[0],
) {
  return ['normAttorney', '/normAttorney/{normAttorneyId}', params] as const
}

export function useGetNormAttorneyNormAttorneyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normAttorney(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneyNormAttorneyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normAttorney>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normAttorney(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneyNormAttorneyIdAssociatedNormJudgesKey(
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

export function useGetNormAttorneyNormAttorneyIdAssociatedNormJudges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdAssociatedNormJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .associatedNormJudges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneyNormAttorneyIdAssociatedNormJudges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdAssociatedNormJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .associatedNormJudges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneyNormAttorneyIdAssociatedNormLawFirmsKey(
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

export function useGetNormAttorneyNormAttorneyIdAssociatedNormLawFirms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdAssociatedNormLawFirmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .associatedNormLawFirms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneyNormAttorneyIdAssociatedNormLawFirms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdAssociatedNormLawFirmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normAttorney>['associatedNormLawFirms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .associatedNormLawFirms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneyNormAttorneyIdAssociatedNormPartiesKey(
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

export function useGetNormAttorneyNormAttorneyIdAssociatedNormParties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdAssociatedNormPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .associatedNormParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneyNormAttorneyIdAssociatedNormParties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorney>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdAssociatedNormPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorney>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .associatedNormParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyKey(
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

export function useGetNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .caseCountAnalyticsByOpposingNormAttorney.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.normAttorney>['caseCountAnalyticsByOpposingNormAttorney']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorneyKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normAttorney(params)
          .caseCountAnalyticsByOpposingNormAttorney.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneySearchKey(
  options?: Parameters<typeof client.normAttorneySearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normAttorneySearch', '/normAttorneySearch', keyArgs] as const
}

export function useGetNormAttorneySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normAttorneySearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normAttorneySearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normAttorneySearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normAttorneySearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normAttorneySearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.normAttorneySearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normAttorneySearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormAttorneySearchNormAttorneySearchIdKey(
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

export function useGetNormAttorneySearchNormAttorneySearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorneySearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneySearchNormAttorneySearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normAttorneySearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormAttorneySearchNormAttorneySearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normAttorneySearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normAttorneySearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormAttorneySearchNormAttorneySearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normAttorneySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normAttorneySearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormJudgeNormJudgeIdKey(params: Parameters<typeof client.normJudge>[0]) {
  return ['normJudge', '/normJudge/{normJudgeId}', params] as const
}

export function useGetNormJudgeNormJudgeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normJudge>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normJudge(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormJudgeNormJudgeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normJudge>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normJudge>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normJudge(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormJudgeNormJudgeIdAssociatedNormAttorneysKey(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudge', '/normJudge/{normJudgeId}/associatedNormAttorneys', params, keyArgs] as const
}

export function useGetNormJudgeNormJudgeIdAssociatedNormAttorneys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdAssociatedNormAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normJudge(params)
          .associatedNormAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormJudgeNormJudgeIdAssociatedNormAttorneys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdAssociatedNormAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normJudge(params)
          .associatedNormAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormJudgeNormJudgeIdAssociatedNormLawFirmsKey(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudge', '/normJudge/{normJudgeId}/associatedNormLawFirms', params, keyArgs] as const
}

export function useGetNormJudgeNormJudgeIdAssociatedNormLawFirms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdAssociatedNormLawFirmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normJudge(params)
          .associatedNormLawFirms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormJudgeNormJudgeIdAssociatedNormLawFirms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdAssociatedNormLawFirmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normJudge(params)
          .associatedNormLawFirms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormJudgeNormJudgeIdAssociatedNormPartiesKey(
  params: Parameters<typeof client.normJudge>[0],
  options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudge', '/normJudge/{normJudgeId}/associatedNormParties', params, keyArgs] as const
}

export function useGetNormJudgeNormJudgeIdAssociatedNormParties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdAssociatedNormPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normJudge(params)
          .associatedNormParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormJudgeNormJudgeIdAssociatedNormParties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudge>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeNormJudgeIdAssociatedNormPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudge>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normJudge(params)
          .associatedNormParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormJudgeSearchKey(
  options?: Parameters<typeof client.normJudgeSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudgeSearch', '/normJudgeSearch', keyArgs] as const
}

export function useGetNormJudgeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normJudgeSearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normJudgeSearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormJudgeSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normJudgeSearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normJudgeSearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.normJudgeSearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normJudgeSearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormJudgeSearchNormJudgeSearchIdKey(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normJudgeSearch', '/normJudgeSearch/{normJudgeSearchId}', params, keyArgs] as const
}

export function useGetNormJudgeSearchNormJudgeSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeSearchNormJudgeSearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normJudgeSearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormJudgeSearchNormJudgeSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normJudgeSearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normJudgeSearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormJudgeSearchNormJudgeSearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normJudgeSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normJudgeSearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmNormLawFirmIdKey(
  params: Parameters<typeof client.normLawFirm>[0],
) {
  return ['normLawFirm', '/normLawFirm/{normLawFirmId}', params] as const
}

export function useGetNormLawFirmNormLawFirmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normLawFirm(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmNormLawFirmId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normLawFirm>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normLawFirm(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmNormLawFirmIdAssociatedNormAttorneysKey(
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

export function useGetNormLawFirmNormLawFirmIdAssociatedNormAttorneys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdAssociatedNormAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .associatedNormAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmNormLawFirmIdAssociatedNormAttorneys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdAssociatedNormAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormAttorneys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .associatedNormAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmNormLawFirmIdAssociatedNormJudgesKey(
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

export function useGetNormLawFirmNormLawFirmIdAssociatedNormJudges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdAssociatedNormJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .associatedNormJudges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmNormLawFirmIdAssociatedNormJudges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdAssociatedNormJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .associatedNormJudges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmNormLawFirmIdAssociatedNormPartiesKey(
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

export function useGetNormLawFirmNormLawFirmIdAssociatedNormParties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdAssociatedNormPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .associatedNormParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmNormLawFirmIdAssociatedNormParties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdAssociatedNormPartiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirm>['associatedNormParties']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .associatedNormParties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmKey(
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

export function useGetNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .caseCountAnalyticsByOpposingNormLawFirm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirm<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmNormLawFirmIdCaseCountAnalyticsByOpposingNormLawFirmKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normLawFirm>['caseCountAnalyticsByOpposingNormLawFirm']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normLawFirm(params)
          .caseCountAnalyticsByOpposingNormLawFirm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmSearchKey(
  options?: Parameters<typeof client.normLawFirmSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normLawFirmSearch', '/normLawFirmSearch', keyArgs] as const
}

export function useGetNormLawFirmSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normLawFirmSearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normLawFirmSearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normLawFirmSearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.normLawFirmSearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normLawFirmSearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormLawFirmSearchNormLawFirmSearchIdKey(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normLawFirmSearch', '/normLawFirmSearch/{normLawFirmSearchId}', params, keyArgs] as const
}

export function useGetNormLawFirmSearchNormLawFirmSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmSearchNormLawFirmSearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normLawFirmSearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormLawFirmSearchNormLawFirmSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normLawFirmSearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normLawFirmSearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormLawFirmSearchNormLawFirmSearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normLawFirmSearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normLawFirmSearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartyNormPartyIdKey(params: Parameters<typeof client.normParty>[0]) {
  return ['normParty', '/normParty/{normPartyId}', params] as const
}

export function useGetNormPartyNormPartyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normParty>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normParty>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normParty(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartyNormPartyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.normParty>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normParty>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normParty(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartyNormPartyIdAssociatedNormAttorneysKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normParty', '/normParty/{normPartyId}/associatedNormAttorneys', params, keyArgs] as const
}

export function useGetNormPartyNormPartyIdAssociatedNormAttorneys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdAssociatedNormAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .associatedNormAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartyNormPartyIdAssociatedNormAttorneys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdAssociatedNormAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .associatedNormAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartyNormPartyIdAssociatedNormJudgesKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normParty', '/normParty/{normPartyId}/associatedNormJudges', params, keyArgs] as const
}

export function useGetNormPartyNormPartyIdAssociatedNormJudges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdAssociatedNormJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .associatedNormJudges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartyNormPartyIdAssociatedNormJudges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdAssociatedNormJudgesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormJudges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .associatedNormJudges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartyNormPartyIdAssociatedNormLawFirmsKey(
  params: Parameters<typeof client.normParty>[0],
  options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normParty', '/normParty/{normPartyId}/associatedNormLawFirms', params, keyArgs] as const
}

export function useGetNormPartyNormPartyIdAssociatedNormLawFirms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdAssociatedNormLawFirmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .associatedNormLawFirms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartyNormPartyIdAssociatedNormLawFirms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.normParty>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdAssociatedNormLawFirmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normParty>['associatedNormLawFirms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .associatedNormLawFirms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyKey(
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

export function useGetNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .caseCountAnalyticsByOpposingNormParty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormParty<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartyNormPartyIdCaseCountAnalyticsByOpposingNormPartyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.normParty>['caseCountAnalyticsByOpposingNormParty']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .normParty(params)
          .caseCountAnalyticsByOpposingNormParty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartySearchKey(
  options?: Parameters<typeof client.normPartySearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normPartySearch', '/normPartySearch', keyArgs] as const
}

export function useGetNormPartySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normPartySearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normPartySearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.normPartySearch.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.normPartySearch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartySearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.normPartySearch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normPartySearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNormPartySearchNormPartySearchIdKey(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['normPartySearch', '/normPartySearch/{normPartySearchId}', params, keyArgs] as const
}

export function useGetNormPartySearchNormPartySearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartySearchNormPartySearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normPartySearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNormPartySearchNormPartySearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.normPartySearch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.normPartySearch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNormPartySearchNormPartySearchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.normPartySearch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.normPartySearch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerImportCaseByCourtUsingCaseNumberKey(
  options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacer', '/pacer/importCaseByCourtUsingCaseNumber', keyArgs] as const
}

export function useGetPacerImportCaseByCourtUsingCaseNumber<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerImportCaseByCourtUsingCaseNumberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacer.importCaseByCourtUsingCaseNumber.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerImportCaseByCourtUsingCaseNumber<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerImportCaseByCourtUsingCaseNumberKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacer.importCaseByCourtUsingCaseNumber.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacer.importCaseByCourtUsingCaseNumber.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorCaseSearchAllCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/allCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorCaseSearchAllCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchAllCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.allCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorCaseSearchAllCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.allCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchAllCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.allCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.allCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorCaseSearchAppealCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/appealCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorCaseSearchAppealCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchAppealCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.appealCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorCaseSearchAppealCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchAppealCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.appealCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.appealCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorCaseSearchBankruptcyCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/bankruptcyCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorCaseSearchBankruptcyCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchBankruptcyCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.bankruptcyCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorCaseSearchBankruptcyCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchBankruptcyCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.bankruptcyCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.bankruptcyCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorCaseSearchCivilCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/civilCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorCaseSearchCivilCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchCivilCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.civilCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorCaseSearchCivilCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchCivilCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.civilCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.civilCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorCaseSearchCriminalCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/criminalCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorCaseSearchCriminalCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchCriminalCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.criminalCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorCaseSearchCriminalCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchCriminalCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.criminalCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.criminalCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorCaseSearchMultiDistrictCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/caseSearch/multiDistrictCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorCaseSearchMultiDistrictCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchMultiDistrictCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.multiDistrictCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorCaseSearchMultiDistrictCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorCaseSearchMultiDistrictCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.caseSearch.multiDistrictCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.caseSearch.multiDistrictCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorPartySearchAllCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/allCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorPartySearchAllCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchAllCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.allCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorPartySearchAllCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.allCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchAllCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.allCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.allCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorPartySearchAppealCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/appealCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorPartySearchAppealCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchAppealCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.appealCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorPartySearchAppealCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.appealCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchAppealCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.appealCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.appealCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorPartySearchBankruptcyCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/bankruptcyCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorPartySearchBankruptcyCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchBankruptcyCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.bankruptcyCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorPartySearchBankruptcyCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchBankruptcyCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.bankruptcyCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.bankruptcyCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorPartySearchCivilCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/civilCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorPartySearchCivilCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchCivilCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.civilCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorPartySearchCivilCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.civilCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchCivilCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.civilCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.civilCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorPartySearchCriminalCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/criminalCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorPartySearchCriminalCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchCriminalCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.criminalCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorPartySearchCriminalCourts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchCriminalCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.criminalCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.criminalCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCaseLocatorPartySearchMultiDistrictCourtsKey(
  options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCaseLocator', '/pacerCaseLocator/partySearch/multiDistrictCourts', keyArgs] as const
}

export function useGetPacerCaseLocatorPartySearchMultiDistrictCourts<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchMultiDistrictCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.multiDistrictCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCaseLocatorPartySearchMultiDistrictCourts<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCaseLocatorPartySearchMultiDistrictCourtsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pacerCaseLocator.partySearch.multiDistrictCourts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.pacerCaseLocator.partySearch.multiDistrictCourts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPacerCredentialKey(
  options?: Parameters<typeof client.pacerCredential.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pacerCredential', '/pacerCredential', keyArgs] as const
}

export function useGetPacerCredential<
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pacerCredential.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCredentialKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pacerCredential.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCredential<
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.pacerCredential.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCredentialKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.pacerCredential.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pacerCredential.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPacerCredentialKey() {
  return ['pacerCredential', '/pacerCredential', 'PUT'] as const
}

export function usePutPacerCredential<
  TError = Exclude<Awaited<ReturnType<typeof client.pacerCredential.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pacerCredential.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pacerCredential.put>[0]
      options?: Parameters<typeof client.pacerCredential.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPacerCredentialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pacerCredential.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pacerCredential.put>[0]
        options?: Parameters<typeof client.pacerCredential.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pacerCredential.put>[0]
            options?: Parameters<typeof client.pacerCredential.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.pacerCredential.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPacerCredentialPacerUserIdKey(
  params: Parameters<typeof client.pacerCredential>[0],
) {
  return ['pacerCredential', '/pacerCredential/{pacerUserId}', params] as const
}

export function useGetPacerCredentialPacerUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCredentialPacerUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pacerCredential(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPacerCredentialPacerUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.pacerCredential>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPacerCredentialPacerUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pacerCredential(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePacerCredentialPacerUserIdKey() {
  return ['pacerCredential', '/pacerCredential/{pacerUserId}', 'DELETE'] as const
}

export function useDeletePacerCredentialPacerUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pacerCredential>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePacerCredentialPacerUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.pacerCredential>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.pacerCredential>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pacerCredential(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPartyPartyIdKey(params: Parameters<typeof client.party>[0]) {
  return ['party', '/party/{partyId}', params] as const
}

export function useGetPartyPartyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.party>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPartyPartyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.party(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPartyPartyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.party>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPartyPartyIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.party>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.party(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPartyPartyIdAssociatedAttorneysKey(
  params: Parameters<typeof client.party>[0],
  options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['party', '/party/{partyId}/associatedAttorneys', params, keyArgs] as const
}

export function useGetPartyPartyIdAssociatedAttorneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartyPartyIdAssociatedAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.party(params).associatedAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPartyPartyIdAssociatedAttorneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.party>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.party>['associatedAttorneys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartyPartyIdAssociatedAttorneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.party>['associatedAttorneys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.party(params).associatedAttorneys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
