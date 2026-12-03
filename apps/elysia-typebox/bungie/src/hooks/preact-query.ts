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

export function getAppKey() {
  return ['App'] as const
}

export function getCommunityContentKey() {
  return ['CommunityContent'] as const
}

export function getContentKey() {
  return ['Content'] as const
}

export function getDestiny2Key() {
  return ['Destiny2'] as const
}

export function getFireteamKey() {
  return ['Fireteam'] as const
}

export function getForumKey() {
  return ['Forum'] as const
}

export function getGetAvailableLocalesKey() {
  return ['GetAvailableLocales'] as const
}

export function getGlobalAlertsKey() {
  return ['GlobalAlerts'] as const
}

export function getGroupV2Key() {
  return ['GroupV2'] as const
}

export function getSettingsKey() {
  return ['Settings'] as const
}

export function getSocialKey() {
  return ['Social'] as const
}

export function getTokensKey() {
  return ['Tokens'] as const
}

export function getTrendingKey() {
  return ['Trending'] as const
}

export function getUserKey() {
  return ['User'] as const
}

export function getUserSystemOverridesKey() {
  return ['UserSystemOverrides'] as const
}

export function getAppApiUsageApplicationIdIndexQueryKey(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['App', '/App/ApiUsage/{applicationId}/', params, keyArgs] as const
}

export function getAppApiUsageApplicationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppApiUsageApplicationIdIndexQueryKey>
  >({
    queryKey: getAppApiUsageApplicationIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.App.ApiUsage(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppApiUsageApplicationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppApiUsageApplicationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppApiUsageApplicationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppApiUsageApplicationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppApiUsageApplicationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppApiUsageApplicationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppFirstPartyIndexQueryKey() {
  return ['App', '/App/FirstParty/'] as const
}

export function getAppFirstPartyIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.App.FirstParty.get>>['error'], null>,
>(options?: Parameters<typeof client.App.FirstParty.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppFirstPartyIndexQueryKey>
  >({
    queryKey: getAppFirstPartyIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.App.FirstParty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppFirstPartyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.App.FirstParty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppFirstPartyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.App.FirstParty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppFirstPartyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppFirstPartyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.App.FirstParty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppFirstPartyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.App.FirstParty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppFirstPartyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserGetBungieNetUserByIdIdIndexQueryKey(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
) {
  return ['User', '/User/GetBungieNetUserById/{id}/', params] as const
}

export function getUserGetBungieNetUserByIdIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
  options?: Parameters<ReturnType<typeof client.User.GetBungieNetUserById>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetBungieNetUserByIdIdIndexQueryKey>
  >({
    queryKey: getUserGetBungieNetUserByIdIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetBungieNetUserById(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetBungieNetUserByIdIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetBungieNetUserByIdIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.User.GetBungieNetUserById>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetBungieNetUserByIdIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetBungieNetUserByIdIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetBungieNetUserByIdIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.User.GetBungieNetUserById>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetBungieNetUserByIdIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
) {
  return ['User', '/User/GetSanitizedPlatformDisplayNames/{membershipId}/', params] as const
}

export function getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
  options?: Parameters<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey>
  >({
    queryKey: getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetSanitizedPlatformDisplayNames(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetSanitizedPlatformDisplayNamesMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetSanitizedPlatformDisplayNamesMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
) {
  return ['User', '/User/GetCredentialTypesForTargetAccount/{membershipId}/', params] as const
}

export function getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
  options?: Parameters<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey>
  >({
    queryKey: getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetCredentialTypesForTargetAccount(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetCredentialTypesForTargetAccountMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetCredentialTypesForTargetAccountMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserGetAvailableThemesIndexQueryKey() {
  return ['User', '/User/GetAvailableThemes/'] as const
}

export function getUserGetAvailableThemesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>['error'], null>,
>(options?: Parameters<typeof client.User.GetAvailableThemes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetAvailableThemesIndexQueryKey>
  >({
    queryKey: getUserGetAvailableThemesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetAvailableThemes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetAvailableThemesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetAvailableThemesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.User.GetAvailableThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetAvailableThemesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetAvailableThemesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetAvailableThemesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.User.GetAvailableThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetAvailableThemesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey(
  params: Parameters<typeof client.User.GetMembershipsById>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0],
) {
  return [
    'User',
    '/User/GetMembershipsById/{membershipId}/{membershipType}/',
    params,
    params2,
  ] as const
}

export function getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetMembershipsById>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey>
  >({
    queryKey: getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetMembershipsById(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetMembershipsByIdMembershipIdMembershipTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetMembershipsById>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetMembershipsByIdMembershipIdMembershipTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetMembershipsById>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserGetMembershipsForCurrentUserIndexQueryKey() {
  return ['User', '/User/GetMembershipsForCurrentUser/'] as const
}

export function getUserGetMembershipsForCurrentUserIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.User.GetMembershipsForCurrentUser.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetMembershipsForCurrentUserIndexQueryKey>
  >({
    queryKey: getUserGetMembershipsForCurrentUserIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetMembershipsForCurrentUser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetMembershipsForCurrentUserIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetMembershipsForCurrentUserIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.User.GetMembershipsForCurrentUser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetMembershipsForCurrentUserIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetMembershipsForCurrentUserIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetMembershipsForCurrentUserIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.User.GetMembershipsForCurrentUser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetMembershipsForCurrentUserIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey(
  params: Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0],
) {
  return [
    'User',
    '/User/GetMembershipFromHardLinkedCredential/{crType}/{credential}/',
    params,
    params2,
  ] as const
}

export function getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey>
  >({
    queryKey: getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.GetMembershipFromHardLinkedCredential(params)(
        params2,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0],
  params2: Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
) {
  return ['User', '/User/Search/Prefix/{displayNamePrefix}/{page}/', params, params2] as const
}

export function getUserSearchPrefixDisplayNamePrefixPageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey>
  >({
    queryKey: getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.User.Search.Prefix(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserSearchPrefixDisplayNamePrefixPageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserSearchPrefixDisplayNamePrefixPageIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserSearchPrefixDisplayNamePrefixPageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserSearchPrefixDisplayNamePrefixPageIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserSearchGlobalNamePageIndexMutationKey() {
  return ['User', '/User/Search/GlobalName/{page}/', 'POST'] as const
}

export function getPostUserSearchGlobalNamePageIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.User.Search.GlobalName>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[0]
      options?: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSearchGlobalNamePageIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.User.Search.GlobalName(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSearchGlobalNamePageIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.User.Search.GlobalName>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[0]
          options?: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSearchGlobalNamePageIndexMutationOptions<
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

export function getContentGetContentTypeTypeIndexQueryKey(
  params: Parameters<typeof client.Content.GetContentType>[0],
) {
  return ['Content', '/Content/GetContentType/{type}/', params] as const
}

export function getContentGetContentTypeTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentType>[0],
  options?: Parameters<ReturnType<typeof client.Content.GetContentType>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentGetContentTypeTypeIndexQueryKey>
  >({
    queryKey: getContentGetContentTypeTypeIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.GetContentType(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentGetContentTypeTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentType>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentGetContentTypeTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Content.GetContentType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentGetContentTypeTypeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContentGetContentTypeTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentType>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentGetContentTypeTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Content.GetContentType>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentGetContentTypeTypeIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContentGetContentByIdIdLocaleIndexQueryKey(
  params: Parameters<typeof client.Content.GetContentById>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentById>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/GetContentById/{id}/{locale}/', params, params2, keyArgs] as const
}

export function getContentGetContentByIdIdLocaleIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentById>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentById>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentGetContentByIdIdLocaleIndexQueryKey>
  >({
    queryKey: getContentGetContentByIdIdLocaleIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.GetContentById(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentGetContentByIdIdLocaleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentById>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentById>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentGetContentByIdIdLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentGetContentByIdIdLocaleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContentGetContentByIdIdLocaleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentById>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentById>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentGetContentByIdIdLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentGetContentByIdIdLocaleIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey(
  params: Parameters<typeof client.Content.GetContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Content',
    '/Content/GetContentByTagAndType/{tag}/{type}/{locale}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey>
  >({
    queryKey: getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.GetContentByTagAndType(params)(params2)(
        params3,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContentGetContentByTagAndTypeTagTypeLocaleIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryOptions<TData, TError>(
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

export function useSuspenseContentGetContentByTagAndTypeTagTypeLocaleIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryOptions<TData, TError>(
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

export function getContentSearchLocaleIndexQueryKey(
  params: Parameters<typeof client.Content.Search>[0],
  options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/Search/{locale}/', params, keyArgs] as const
}

export function getContentSearchLocaleIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Search>[0],
  options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentSearchLocaleIndexQueryKey>
  >({
    queryKey: getContentSearchLocaleIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.Search(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentSearchLocaleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentSearchLocaleIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContentSearchLocaleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentSearchLocaleIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey(
  params: Parameters<typeof client.Content.SearchContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Content',
    '/Content/SearchContentByTagAndType/{tag}/{type}/{locale}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.SearchContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey>
  >({
    queryKey: getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.SearchContentByTagAndType(params)(params2)(
        params3,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContentSearchContentByTagAndTypeTagTypeLocaleIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.SearchContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryOptions<TData, TError>(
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

export function useSuspenseContentSearchContentByTagAndTypeTagTypeLocaleIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.SearchContentByTagAndType>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryOptions<TData, TError>(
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

export function getContentSearchHelpArticlesSearchtextSizeIndexQueryKey(
  params: Parameters<typeof client.Content.SearchHelpArticles>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0],
) {
  return ['Content', '/Content/SearchHelpArticles/{searchtext}/{size}/', params, params2] as const
}

export function getContentSearchHelpArticlesSearchtextSizeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.SearchHelpArticles>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentSearchHelpArticlesSearchtextSizeIndexQueryKey>
  >({
    queryKey: getContentSearchHelpArticlesSearchtextSizeIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.SearchHelpArticles(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentSearchHelpArticlesSearchtextSizeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.SearchHelpArticles>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchHelpArticlesSearchtextSizeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentSearchHelpArticlesSearchtextSizeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContentSearchHelpArticlesSearchtextSizeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.SearchHelpArticles>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentSearchHelpArticlesSearchtextSizeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentSearchHelpArticlesSearchtextSizeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContentRssNewsArticlesPageTokenIndexQueryKey(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/Rss/NewsArticles/{pageToken}/', params, keyArgs] as const
}

export function getContentRssNewsArticlesPageTokenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentRssNewsArticlesPageTokenIndexQueryKey>
  >({
    queryKey: getContentRssNewsArticlesPageTokenIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Content.Rss.NewsArticles(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContentRssNewsArticlesPageTokenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentRssNewsArticlesPageTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContentRssNewsArticlesPageTokenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContentRssNewsArticlesPageTokenIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentRssNewsArticlesPageTokenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContentRssNewsArticlesPageTokenIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey(
  params: Parameters<typeof client.Forum.GetTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetTopicsPaged/{page}/{pageSize}/{group}/{sort}/{quickDate}/{categoryFilter}/',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    keyArgs,
  ] as const
}

export function getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey
    >
  >({
    queryKey: getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      params6,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetTopicsPaged(params)(params2)(params3)(params4)(
        params5,
      )(params6).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey(
  params: Parameters<typeof client.Forum.GetCoreTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetCoreTopicsPaged/{page}/{sort}/{quickDate}/{categoryFilter}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetCoreTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey>
  >({
    queryKey: getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetCoreTopicsPaged(params)(params2)(params3)(
        params4,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetCoreTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetCoreTopicsPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey(
  params: Parameters<typeof client.Forum.GetPostsThreadedPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
        >
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetPostsThreadedPaged/{parentPostId}/{page}/{pageSize}/{replySize}/{getParentPost}/{rootThreadMode}/{sortMode}/',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    params7,
    keyArgs,
  ] as const
}

export function getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostsThreadedPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
        >
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
                >
              >
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey
    >
  >({
    queryKey:
      getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        params7,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetPostsThreadedPaged(params)(params2)(params3)(
        params4,
      )(params5)(params6)(params7).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostsThreadedPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
                    >
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
            >
          >
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, params7, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostsThreadedPaged>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
                    >
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>
            >
          >
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, params7, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey(
  params: Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
        >
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetPostsThreadedPagedFromChild/{childPostId}/{page}/{pageSize}/{replySize}/{rootThreadMode}/{sortMode}/',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    keyArgs,
  ] as const
}

export function getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
        >
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
                >
              >
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey
    >
  >({
    queryKey:
      getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetPostsThreadedPagedFromChild(params)(params2)(
        params3,
      )(params4)(params5)(params6).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
                    >
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
          >
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0],
  params2: Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>
                    >
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
          >
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetPostAndParentChildPostIdIndexQueryKey(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Forum', '/Forum/GetPostAndParent/{childPostId}/', params, keyArgs] as const
}

export function getForumGetPostAndParentChildPostIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForumGetPostAndParentChildPostIdIndexQueryKey>
  >({
    queryKey: getForumGetPostAndParentChildPostIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetPostAndParent(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetPostAndParentChildPostIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetPostAndParentChildPostIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetPostAndParentChildPostIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetPostAndParentChildPostIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetPostAndParentChildPostIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetPostAndParentChildPostIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey(
  params: Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0],
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetPostAndParentAwaitingApproval/{childPostId}/',
    params,
    keyArgs,
  ] as const
}

export function getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0],
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey>
  >({
    queryKey: getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetPostAndParentAwaitingApproval(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetPostAndParentAwaitingApprovalChildPostIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetPostAndParentAwaitingApprovalChildPostIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetTopicForContentContentIdIndexQueryKey(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
) {
  return ['Forum', '/Forum/GetTopicForContent/{contentId}/', params] as const
}

export function getForumGetTopicForContentContentIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
  options?: Parameters<ReturnType<typeof client.Forum.GetTopicForContent>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForumGetTopicForContentContentIdIndexQueryKey>
  >({
    queryKey: getForumGetTopicForContentContentIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetTopicForContent(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetTopicForContentContentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetTopicForContentContentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.GetTopicForContent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetTopicForContentContentIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetTopicForContentContentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetTopicForContentContentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.GetTopicForContent>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetTopicForContentContentIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumGetForumTagSuggestionsIndexQueryKey(
  options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Forum', '/Forum/GetForumTagSuggestions/', keyArgs] as const
}

export function getForumGetForumTagSuggestionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForumGetForumTagSuggestionsIndexQueryKey>
  >({
    queryKey: getForumGetForumTagSuggestionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.GetForumTagSuggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForumGetForumTagSuggestionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetForumTagSuggestionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumGetForumTagSuggestionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumGetForumTagSuggestionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumGetForumTagSuggestionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumGetForumTagSuggestionsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForumPollTopicIdIndexQueryKey(params: Parameters<typeof client.Forum.Poll>[0]) {
  return ['Forum', '/Forum/Poll/{topicId}/', params] as const
}

export function getForumPollTopicIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Forum.Poll>[0],
  options?: Parameters<ReturnType<typeof client.Forum.Poll>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForumPollTopicIdIndexQueryKey>
  >({
    queryKey: getForumPollTopicIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Forum.Poll(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForumPollTopicIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Forum.Poll>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumPollTopicIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.Poll>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForumPollTopicIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForumPollTopicIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Forum.Poll>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForumPollTopicIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Forum.Poll>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForumPollTopicIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostForumRecruitSummariesIndexMutationKey() {
  return ['Forum', '/Forum/Recruit/Summaries/', 'POST'] as const
}

export function getPostForumRecruitSummariesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Forum.Recruit.Summaries.post>[0]
      options?: Parameters<typeof client.Forum.Recruit.Summaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForumRecruitSummariesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Forum.Recruit.Summaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForumRecruitSummariesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Forum.Recruit.Summaries.post>[0]
          options?: Parameters<typeof client.Forum.Recruit.Summaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForumRecruitSummariesIndexMutationOptions<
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

export function getGroupV2GetAvailableAvatarsIndexQueryKey() {
  return ['GroupV2', '/GroupV2/GetAvailableAvatars/'] as const
}

export function getGroupV2GetAvailableAvatarsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.GroupV2.GetAvailableAvatars.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GetAvailableAvatarsIndexQueryKey>
  >({
    queryKey: getGroupV2GetAvailableAvatarsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.GetAvailableAvatars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GetAvailableAvatarsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GetAvailableAvatarsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GroupV2.GetAvailableAvatars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GetAvailableAvatarsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GetAvailableAvatarsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GetAvailableAvatarsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GroupV2.GetAvailableAvatars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GetAvailableAvatarsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2GetAvailableThemesIndexQueryKey() {
  return ['GroupV2', '/GroupV2/GetAvailableThemes/'] as const
}

export function getGroupV2GetAvailableThemesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.GroupV2.GetAvailableThemes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GetAvailableThemesIndexQueryKey>
  >({
    queryKey: getGroupV2GetAvailableThemesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.GetAvailableThemes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GetAvailableThemesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GetAvailableThemesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GroupV2.GetAvailableThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GetAvailableThemesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GetAvailableThemesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GetAvailableThemesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GroupV2.GetAvailableThemes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GetAvailableThemesIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
) {
  return ['GroupV2', '/GroupV2/GetUserClanInviteSetting/{mType}/', params] as const
}

export function getGroupV2GetUserClanInviteSettingMTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey>
  >({
    queryKey: getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.GetUserClanInviteSetting(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GetUserClanInviteSettingMTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GetUserClanInviteSettingMTypeIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GetUserClanInviteSettingMTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GetUserClanInviteSettingMTypeIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2RecommendedGroupTypeCreateDateRangeIndexMutationKey() {
  return ['GroupV2', '/GroupV2/Recommended/{groupType}/{createDateRange}/', 'POST'] as const
}

export function getPostGroupV2RecommendedGroupTypeCreateDateRangeIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2.Recommended>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recommended>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2RecommendedGroupTypeCreateDateRangeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2.Recommended(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2RecommendedGroupTypeCreateDateRangeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2.Recommended>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recommended>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2RecommendedGroupTypeCreateDateRangeIndexMutationOptions<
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

export function getPostGroupV2SearchIndexMutationKey() {
  return ['GroupV2', '/GroupV2/Search/', 'POST'] as const
}

export function getPostGroupV2SearchIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GroupV2.Search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GroupV2.Search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GroupV2.Search.post>[0]
      options?: Parameters<typeof client.GroupV2.Search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2SearchIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2.Search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2SearchIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.GroupV2.Search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.GroupV2.Search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.GroupV2.Search.post>[0]
          options?: Parameters<typeof client.GroupV2.Search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2SearchIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdIndexQueryKey(params: Parameters<typeof client.GroupV2>[0]) {
  return ['GroupV2', '/GroupV2/{groupId}/', params] as const
}

export function getGroupV2GroupIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2NameGroupNameGroupTypeIndexQueryKey(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
) {
  return ['GroupV2', '/GroupV2/Name/{groupName}/{groupType}/', params, params2] as const
}

export function getGroupV2NameGroupNameGroupTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2NameGroupNameGroupTypeIndexQueryKey>
  >({
    queryKey: getGroupV2NameGroupNameGroupTypeIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.Name(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2NameGroupNameGroupTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2NameGroupNameGroupTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2NameGroupNameGroupTypeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2NameGroupNameGroupTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2NameGroupNameGroupTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2NameGroupNameGroupTypeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2NameV2IndexMutationKey() {
  return ['GroupV2', '/GroupV2/NameV2/', 'POST'] as const
}

export function getPostGroupV2NameV2IndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GroupV2.NameV2.post>[0]
      options?: Parameters<typeof client.GroupV2.NameV2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2NameV2IndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2.NameV2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2NameV2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.GroupV2.NameV2.post>[0]
          options?: Parameters<typeof client.GroupV2.NameV2.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2NameV2IndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdOptionalConversationsIndexQueryKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/OptionalConversations/', params] as const
}

export function getGroupV2GroupIdOptionalConversationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdOptionalConversationsIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdOptionalConversationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .OptionalConversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdOptionalConversationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdOptionalConversationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdOptionalConversationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdOptionalConversationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdOptionalConversationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdOptionalConversationsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdEditIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Edit/', 'POST'] as const
}

export function getPostGroupV2GroupIdEditIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdEditIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).Edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdEditIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[0]
          options?: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdEditIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostGroupV2GroupIdEditClanBannerIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/EditClanBanner/', 'POST'] as const
}

export function getPostGroupV2GroupIdEditClanBannerIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdEditClanBannerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).EditClanBanner.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdEditClanBannerIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[0]
          options?: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdEditClanBannerIndexMutationOptions<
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

export function getPostGroupV2GroupIdEditFounderOptionsIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/EditFounderOptions/', 'POST'] as const
}

export function getPostGroupV2GroupIdEditFounderOptionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdEditFounderOptionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).EditFounderOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdEditFounderOptionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdEditFounderOptionsIndexMutationOptions<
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

export function getPostGroupV2GroupIdOptionalConversationsAddIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/OptionalConversations/Add/', 'POST'] as const
}

export function getPostGroupV2GroupIdOptionalConversationsAddIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdOptionalConversationsAddIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .OptionalConversations.Add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdOptionalConversationsAddIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdOptionalConversationsAddIndexMutationOptions<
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

export function getPostGroupV2GroupIdOptionalConversationsEditConversationIdIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/OptionalConversations/Edit/{conversationId}/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdOptionalConversationsEditConversationIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdOptionalConversationsEditConversationIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .OptionalConversations.Edit(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdOptionalConversationsEditConversationIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdOptionalConversationsEditConversationIdIndexMutationOptions<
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

export function getGroupV2GroupIdMembersIndexQueryKey(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GroupV2', '/GroupV2/{groupId}/Members/', params, keyArgs] as const
}

export function getGroupV2GroupIdMembersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdMembersIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdMembersIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdMembersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdMembersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdMembersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdMembersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdMembersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdMembersIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdAdminsAndFounderIndexQueryKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/AdminsAndFounder/', params] as const
}

export function getGroupV2GroupIdAdminsAndFounderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdAdminsAndFounderIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdAdminsAndFounderIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .AdminsAndFounder.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdAdminsAndFounderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdAdminsAndFounderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdAdminsAndFounderIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdAdminsAndFounderIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdAdminsAndFounderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdAdminsAndFounderIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/SetMembershipType/{memberType}/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']>
            >['SetMembershipType']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members(params2)(params3)
        .SetMembershipType(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.GroupV2>['Members']>
                >['SetMembershipType']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']>
              >['SetMembershipType']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']>
              >['SetMembershipType']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Kick/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members(params2)(params3)
        .Kick.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Ban/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members(params2)(params3)
        .Ban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Unban/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members(params2)(params3)
        .Unban.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdBannedIndexQueryKey(params: Parameters<typeof client.GroupV2>[0]) {
  return ['GroupV2', '/GroupV2/{groupId}/Banned/', params] as const
}

export function getGroupV2GroupIdBannedIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['Banned']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdBannedIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdBannedIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Banned.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdBannedIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdBannedIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['Banned']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdBannedIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdBannedIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdBannedIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['Banned']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdBannedIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdEditHistoryIndexQueryKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/EditHistory/', params] as const
}

export function getGroupV2GroupIdEditHistoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['EditHistory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdEditHistoryIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdEditHistoryIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .EditHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdEditHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdEditHistoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['EditHistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdEditHistoryIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdEditHistoryIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdEditHistoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['EditHistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdEditHistoryIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Admin/AbdicateFoundership/{membershipType}/{founderIdNew}/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Admin.AbdicateFoundership(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdMembersPendingIndexQueryKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/Members/Pending/', params] as const
}

export function getGroupV2GroupIdMembersPendingIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdMembersPendingIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdMembersPendingIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members.Pending.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdMembersPendingIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdMembersPendingIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdMembersPendingIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdMembersPendingIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdMembersPendingIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdMembersPendingIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/Members/InvitedIndividuals/', params] as const
}

export function getGroupV2GroupIdMembersInvitedIndividualsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<
    ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey>
  >({
    queryKey: getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members.InvitedIndividuals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2GroupIdMembersInvitedIndividualsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2GroupIdMembersInvitedIndividualsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2GroupIdMembersInvitedIndividualsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2GroupIdMembersInvitedIndividualsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersApproveAllIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/ApproveAll/', 'POST'] as const
}

export function getPostGroupV2GroupIdMembersApproveAllIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersApproveAllIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).Members.ApproveAll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersApproveAllIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdMembersApproveAllIndexMutationOptions<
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

export function getPostGroupV2GroupIdMembersDenyAllIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/DenyAll/', 'POST'] as const
}

export function getPostGroupV2GroupIdMembersDenyAllIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersDenyAllIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).Members.DenyAll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersDenyAllIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[0]
          options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdMembersDenyAllIndexMutationOptions<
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

export function getPostGroupV2GroupIdMembersApproveListIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/ApproveList/', 'POST'] as const
}

export function getPostGroupV2GroupIdMembersApproveListIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersApproveListIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).Members.ApproveList.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersApproveListIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdMembersApproveListIndexMutationOptions<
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

export function getPostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/Approve/{membershipType}/{membershipId}/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['Approve']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members.Approve(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['Approve']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersDenyListIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/DenyList/', 'POST'] as const
}

export function getPostGroupV2GroupIdMembersDenyListIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.GroupV2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[0]
      options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupV2GroupIdMembersDenyListIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GroupV2(params).Members.DenyList.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersDenyListIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[0]
          options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupV2GroupIdMembersDenyListIndexMutationOptions<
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

export function getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
  params: Parameters<typeof client.GroupV2.User>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0],
) {
  return [
    'GroupV2',
    '/GroupV2/User/{membershipType}/{membershipId}/{filter}/{groupType}/',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.User>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey>
  >({
    queryKey: getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.User(params)(params2)(params3)(params4).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.User>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.User>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey(
  params: Parameters<typeof client.GroupV2.Recover>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recover>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0],
) {
  return [
    'GroupV2',
    '/GroupV2/Recover/{membershipType}/{membershipId}/{groupType}/',
    params,
    params2,
    params3,
  ] as const
}

export function getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Recover>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recover>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey>
  >({
    queryKey: getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.Recover(params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Recover>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recover>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryOptions<TData, TError>(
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

export function useSuspenseGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Recover>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recover>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryOptions<TData, TError>(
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

export function getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
  params: Parameters<typeof client.GroupV2.User.Potential>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0],
) {
  return [
    'GroupV2',
    '/GroupV2/User/Potential/{membershipType}/{membershipId}/{filter}/{groupType}/',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.User.Potential>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey>
  >({
    queryKey: getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GroupV2.User.Potential(params)(params2)(params3)(
        params4,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.User.Potential>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.User.Potential>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/IndividualInvite/{membershipType}/{membershipId}/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members.IndividualInvite(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexMutationKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/IndividualInviteCancel/{membershipType}/{membershipId}/',
    'POST',
  ] as const
}

export function getPostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .GroupV2(params)
        .Members.IndividualInviteCancel(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTokensPartnerForceDropsRepairIndexMutationKey() {
  return ['Tokens', '/Tokens/Partner/ForceDropsRepair/', 'POST'] as const
}

export function getPostTokensPartnerForceDropsRepairIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[0]
      options?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokensPartnerForceDropsRepairIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Tokens.Partner.ForceDropsRepair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTokensPartnerForceDropsRepairIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[0]
          options?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTokensPartnerForceDropsRepairIndexMutationOptions<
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

export function getPostTokensPartnerClaimOfferIndexMutationKey() {
  return ['Tokens', '/Tokens/Partner/ClaimOffer/', 'POST'] as const
}

export function getPostTokensPartnerClaimOfferIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[0]
      options?: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokensPartnerClaimOfferIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Tokens.Partner.ClaimOffer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTokensPartnerClaimOfferIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[0]
          options?: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTokensPartnerClaimOfferIndexMutationOptions<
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

export function getPostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexMutationKey() {
  return [
    'Tokens',
    '/Tokens/Partner/ApplyMissingOffers/{partnerApplicationId}/{targetBnetMembershipId}/',
    'POST',
  ] as const
}

export function getPostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Tokens.Partner.ApplyMissingOffers>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Tokens.Partner.ApplyMissingOffers(params)(params2).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Tokens.Partner.ApplyMissingOffers>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexMutationOptions<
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

export function getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0],
) {
  return [
    'Tokens',
    '/Tokens/Partner/History/{partnerApplicationId}/{targetBnetMembershipId}/',
    params,
    params2,
  ] as const
}

export function getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey
    >
  >({
    queryKey: getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tokens.Partner.History(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0],
) {
  return [
    'Tokens',
    '/Tokens/Partner/History/{targetBnetMembershipId}/Application/{partnerApplicationId}/',
    params,
    params2,
  ] as const
}

export function getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey
    >
  >({
    queryKey:
      getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tokens.Partner.History(params)
        .Application(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.History>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
) {
  return ['Tokens', '/Tokens/Rewards/GetRewardsForUser/{membershipId}/', params] as const
}

export function getTokensRewardsGetRewardsForUserMembershipIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
  options?: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey>
  >({
    queryKey: getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tokens.Rewards.GetRewardsForUser(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTokensRewardsGetRewardsForUserMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensRewardsGetRewardsForUserMembershipIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensRewardsGetRewardsForUserMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensRewardsGetRewardsForUserMembershipIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0],
) {
  return [
    'Tokens',
    '/Tokens/Rewards/GetRewardsForPlatformUser/{membershipId}/{membershipType}/',
    params,
    params2,
  ] as const
}

export function getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey
    >
  >({
    queryKey: getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tokens.Rewards.GetRewardsForPlatformUser(params)(
        params2,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTokensRewardsBungieRewardsIndexQueryKey() {
  return ['Tokens', '/Tokens/Rewards/BungieRewards/'] as const
}

export function getTokensRewardsBungieRewardsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Tokens.Rewards.BungieRewards.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensRewardsBungieRewardsIndexQueryKey>
  >({
    queryKey: getTokensRewardsBungieRewardsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Tokens.Rewards.BungieRewards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTokensRewardsBungieRewardsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensRewardsBungieRewardsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Tokens.Rewards.BungieRewards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensRewardsBungieRewardsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensRewardsBungieRewardsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensRewardsBungieRewardsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Tokens.Rewards.BungieRewards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensRewardsBungieRewardsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2ManifestIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Manifest/'] as const
}

export function getDestiny2ManifestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>['error'], null>,
>(options?: Parameters<typeof client.Destiny2.Manifest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2ManifestIndexQueryKey>
  >({
    queryKey: getDestiny2ManifestIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Manifest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2ManifestIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ManifestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Manifest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestiny2ManifestIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestiny2ManifestIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ManifestIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Manifest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestiny2ManifestIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
) {
  return ['Destiny2', '/Destiny2/Manifest/{entityType}/{hashIdentifier}/', params, params2] as const
}

export function getDestiny2ManifestEntityTypeHashIdentifierIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey>
  >({
    queryKey: getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Manifest(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2ManifestEntityTypeHashIdentifierIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2ManifestEntityTypeHashIdentifierIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2ManifestEntityTypeHashIdentifierIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2ManifestEntityTypeHashIdentifierIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexMutationKey() {
  return [
    'Destiny2',
    '/Destiny2/SearchDestinyPlayerByBungieName/{membershipType}/',
    'POST',
  ] as const
}

export function getPostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Destiny2.SearchDestinyPlayerByBungieName>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.SearchDestinyPlayerByBungieName(params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Destiny2.SearchDestinyPlayerByBungieName>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexMutationOptions<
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

export function getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{membershipId}/LinkedProfiles/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey>
  >({
    queryKey: getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .LinkedProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey>
  >({
    queryKey: getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileDestinyMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileDestinyMembershipIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey
    >
  >({
    queryKey: getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .Character(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Clan>[0],
) {
  return ['Destiny2', '/Destiny2/Clan/{groupId}/WeeklyRewardState/', params] as const
}

export function getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Clan>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey>
  >({
    queryKey: getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Clan(params).WeeklyRewardState.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2ClanGroupIdWeeklyRewardStateIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Clan>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2ClanGroupIdWeeklyRewardStateIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Clan>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2ClanClanBannerDictionaryIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Clan/ClanBannerDictionary/'] as const
}

export function getDestiny2ClanClanBannerDictionaryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Destiny2.Clan.ClanBannerDictionary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2ClanClanBannerDictionaryIndexQueryKey>
  >({
    queryKey: getDestiny2ClanClanBannerDictionaryIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Clan.ClanBannerDictionary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2ClanClanBannerDictionaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ClanClanBannerDictionaryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Clan.ClanBannerDictionary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2ClanClanBannerDictionaryIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2ClanClanBannerDictionaryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ClanClanBannerDictionaryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Clan.ClanBannerDictionary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2ClanClanBannerDictionaryIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Item/{itemInstanceId}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey
    >
  >({
    queryKey: getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .Item(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Vendors']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Vendors/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Vendors']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .Character(params3)
        .Vendors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['Vendors']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Vendors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['Vendors']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Vendors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Vendors/{vendorHash}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
            >['Vendors']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .Character(params3)
        .Vendors(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
                >['Vendors']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Vendors']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
                >['Vendors']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2VendorsIndexQueryKey(
  options?: Parameters<typeof client.Destiny2.Vendors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Destiny2', '/Destiny2/Vendors/', keyArgs] as const
}

export function getDestiny2VendorsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>['error'], null>,
>(options?: Parameters<typeof client.Destiny2.Vendors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2VendorsIndexQueryKey>
  >({
    queryKey: getDestiny2VendorsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Vendors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2VendorsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2VendorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestiny2VendorsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestiny2VendorsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2VendorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestiny2VendorsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Collectibles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Collectibles']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Collectibles/{collectiblePresentationNodeHash}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Collectibles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Collectibles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Collectibles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Collectibles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
            >['Collectibles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Profile(params2)
        .Character(params3)
        .Collectibles(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Collectibles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Collectibles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Collectibles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
                >['Collectibles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Collectibles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Collectibles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
          >['Collectibles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Collectibles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
                >['Collectibles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Collectibles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDestiny2ActionsItemsTransferItemIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/TransferItem/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsTransferItemIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsTransferItemIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.TransferItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsTransferItemIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsTransferItemIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsPullFromPostmasterIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/PullFromPostmaster/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsPullFromPostmasterIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsPullFromPostmasterIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.PullFromPostmaster.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsPullFromPostmasterIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsPullFromPostmasterIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsEquipItemIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/EquipItem/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsEquipItemIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsEquipItemIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.EquipItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsEquipItemIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsEquipItemIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsEquipItemsIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/EquipItems/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsEquipItemsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsEquipItemsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.EquipItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsEquipItemsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsEquipItemsIndexMutationOptions<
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

export function getPostDestiny2ActionsLoadoutsEquipLoadoutIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/EquipLoadout/', 'POST'] as const
}

export function getPostDestiny2ActionsLoadoutsEquipLoadoutIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsLoadoutsEquipLoadoutIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Loadouts.EquipLoadout.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsLoadoutsEquipLoadoutIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsLoadoutsEquipLoadoutIndexMutationOptions<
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

export function getPostDestiny2ActionsLoadoutsSnapshotLoadoutIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/SnapshotLoadout/', 'POST'] as const
}

export function getPostDestiny2ActionsLoadoutsSnapshotLoadoutIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsLoadoutsSnapshotLoadoutIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Loadouts.SnapshotLoadout.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsLoadoutsSnapshotLoadoutIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsLoadoutsSnapshotLoadoutIndexMutationOptions<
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

export function getPostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/', 'POST'] as const
}

export function getPostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>[0]
          options?: Parameters<
            typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexMutationOptions<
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

export function getPostDestiny2ActionsLoadoutsClearLoadoutIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/ClearLoadout/', 'POST'] as const
}

export function getPostDestiny2ActionsLoadoutsClearLoadoutIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsLoadoutsClearLoadoutIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Loadouts.ClearLoadout.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsLoadoutsClearLoadoutIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsLoadoutsClearLoadoutIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsSetLockStateIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/SetLockState/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsSetLockStateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsSetLockStateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.SetLockState.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsSetLockStateIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsSetLockStateIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsSetTrackedStateIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/SetTrackedState/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsSetTrackedStateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsSetTrackedStateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.SetTrackedState.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsSetTrackedStateIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsSetTrackedStateIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsInsertSocketPlugIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/InsertSocketPlug/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsInsertSocketPlugIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsInsertSocketPlugIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.InsertSocketPlug.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsInsertSocketPlugIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsInsertSocketPlugIndexMutationOptions<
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

export function getPostDestiny2ActionsItemsInsertSocketPlugFreeIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/InsertSocketPlugFree/', 'POST'] as const
}

export function getPostDestiny2ActionsItemsInsertSocketPlugFreeIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2ActionsItemsInsertSocketPlugFreeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Actions.Items.InsertSocketPlugFree.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2ActionsItemsInsertSocketPlugFreeIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[0]
          options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2ActionsItemsInsertSocketPlugFreeIndexMutationOptions<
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

export function getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
) {
  return ['Destiny2', '/Destiny2/Stats/PostGameCarnageReport/{activityId}/', params] as const
}

export function getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey>
  >({
    queryKey: getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Stats.PostGameCarnageReport(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2StatsPostGameCarnageReportActivityIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2StatsPostGameCarnageReportActivityIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDestiny2StatsPostGameCarnageReportActivityIdReportIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Stats/PostGameCarnageReport/{activityId}/Report/', 'POST'] as const
}

export function getPostDestiny2StatsPostGameCarnageReportActivityIdReportIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2StatsPostGameCarnageReportActivityIdReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Stats.PostGameCarnageReport(params).Report.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2StatsPostGameCarnageReportActivityIdReportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostDestiny2StatsPostGameCarnageReportActivityIdReportIndexMutationOptions<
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

export function getDestiny2StatsDefinitionIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Stats/Definition/'] as const
}

export function getDestiny2StatsDefinitionIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>['error'], null>,
>(options?: Parameters<typeof client.Destiny2.Stats.Definition.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2StatsDefinitionIndexQueryKey>
  >({
    queryKey: getDestiny2StatsDefinitionIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Stats.Definition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2StatsDefinitionIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsDefinitionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Stats.Definition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2StatsDefinitionIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2StatsDefinitionIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsDefinitionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Stats.Definition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2StatsDefinitionIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Destiny2', '/Destiny2/Stats/Leaderboards/Clans/{groupId}/', params, keyArgs] as const
}

export function getDestiny2StatsLeaderboardsClansGroupIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey>
  >({
    queryKey: getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Stats.Leaderboards.Clans(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2StatsLeaderboardsClansGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2StatsLeaderboardsClansGroupIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2StatsLeaderboardsClansGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2StatsLeaderboardsClansGroupIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Destiny2', '/Destiny2/Stats/AggregateClanStats/{groupId}/', params, keyArgs] as const
}

export function getDestiny2StatsAggregateClanStatsGroupIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey>
  >({
    queryKey: getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Stats.AggregateClanStats(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2StatsAggregateClanStatsGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2StatsAggregateClanStatsGroupIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2StatsAggregateClanStatsGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2StatsAggregateClanStatsGroupIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Stats/Leaderboards/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey
    >
  >({
    queryKey: getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Account(params2)
        .Stats.Leaderboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.Destiny2>['Account']
              >['Stats']['Leaderboards']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.Destiny2>['Account']
              >['Stats']['Leaderboards']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/Stats/Leaderboards/{membershipType}/{destinyMembershipId}/{characterId}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey
    >
  >({
    queryKey: getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Stats.Leaderboards(params)(params2)(
        params3,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2ArmorySearchTypeSearchTermIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Armory.Search>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/Armory/Search/{type}/{searchTerm}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDestiny2ArmorySearchTypeSearchTermIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Armory.Search>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2ArmorySearchTypeSearchTermIndexQueryKey>
  >({
    queryKey: getDestiny2ArmorySearchTypeSearchTermIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Armory.Search(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2ArmorySearchTypeSearchTermIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Armory.Search>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ArmorySearchTypeSearchTermIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2ArmorySearchTypeSearchTermIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2ArmorySearchTypeSearchTermIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Armory.Search>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2ArmorySearchTypeSearchTermIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2ArmorySearchTypeSearchTermIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
          >['Stats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Account(params2)
        .Character(params3)
        .Stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Stats/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey>
  >({
    queryKey: getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Account(params2)
        .Stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['Activities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/Activities/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['Activities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['Activities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['Activities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
          >['Stats']['Activities']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Account(params2)
        .Character(params3)
        .Stats.Activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['Activities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['Activities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['Activities']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['Activities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['Activities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['Activities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['Activities']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['Activities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
) {
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/UniqueWeapons/',
    params,
    params2,
    params3,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['UniqueWeapons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['UniqueWeapons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['UniqueWeapons']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
          >['Stats']['UniqueWeapons']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Account(params2)
        .Character(params3)
        .Stats.UniqueWeapons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['UniqueWeapons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['UniqueWeapons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['UniqueWeapons']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['UniqueWeapons']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['UniqueWeapons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['UniqueWeapons']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['UniqueWeapons']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['UniqueWeapons']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
) {
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/AggregateActivityStats/',
    params,
    params2,
    params3,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['AggregateActivityStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['AggregateActivityStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['AggregateActivityStats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
          >['Stats']['AggregateActivityStats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey
    >
  >({
    queryKey:
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Destiny2(params)
        .Account(params2)
        .Character(params3)
        .Stats.AggregateActivityStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['AggregateActivityStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['AggregateActivityStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['AggregateActivityStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['AggregateActivityStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['AggregateActivityStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
        >['Stats']['AggregateActivityStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Account']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
              >['Stats']['AggregateActivityStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['AggregateActivityStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MilestonesMilestoneHashContentIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
) {
  return ['Destiny2', '/Destiny2/Milestones/{milestoneHash}/Content/', params] as const
}

export function getDestiny2MilestonesMilestoneHashContentIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2MilestonesMilestoneHashContentIndexQueryKey>
  >({
    queryKey: getDestiny2MilestonesMilestoneHashContentIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Milestones(params).Content.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MilestonesMilestoneHashContentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MilestonesMilestoneHashContentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2MilestonesMilestoneHashContentIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2MilestonesMilestoneHashContentIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MilestonesMilestoneHashContentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2MilestonesMilestoneHashContentIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDestiny2MilestonesIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Milestones/'] as const
}

export function getDestiny2MilestonesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>['error'], null>,
>(options?: Parameters<typeof client.Destiny2.Milestones.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2MilestonesIndexQueryKey>
  >({
    queryKey: getDestiny2MilestonesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Milestones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2MilestonesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MilestonesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Milestones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestiny2MilestonesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestiny2MilestonesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2MilestonesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Milestones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestiny2MilestonesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDestiny2AwaInitializeIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Awa/Initialize/', 'POST'] as const
}

export function getPostDestiny2AwaInitializeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Awa.Initialize.post>[0]
      options?: Parameters<typeof client.Destiny2.Awa.Initialize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2AwaInitializeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Awa.Initialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2AwaInitializeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Awa.Initialize.post>[0]
          options?: Parameters<typeof client.Destiny2.Awa.Initialize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2AwaInitializeIndexMutationOptions<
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

export function getPostDestiny2AwaAwaProvideAuthorizationResultIndexMutationKey() {
  return ['Destiny2', '/Destiny2/Awa/AwaProvideAuthorizationResult/', 'POST'] as const
}

export function getPostDestiny2AwaAwaProvideAuthorizationResultIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[0]
      options?: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestiny2AwaAwaProvideAuthorizationResultIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Destiny2.Awa.AwaProvideAuthorizationResult.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDestiny2AwaAwaProvideAuthorizationResultIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[0]
          options?: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestiny2AwaAwaProvideAuthorizationResultIndexMutationOptions<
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

export function getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
) {
  return ['Destiny2', '/Destiny2/Awa/GetActionToken/{correlationId}/', params] as const
}

export function getDestiny2AwaGetActionTokenCorrelationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey>
  >({
    queryKey: getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Destiny2.Awa.GetActionToken(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestiny2AwaGetActionTokenCorrelationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDestiny2AwaGetActionTokenCorrelationIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDestiny2AwaGetActionTokenCorrelationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDestiny2AwaGetActionTokenCorrelationIdIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommunityContentGetSortMediaFilterPageIndexQueryKey(
  params: Parameters<typeof client.CommunityContent.Get>[0],
  params2: Parameters<ReturnType<typeof client.CommunityContent.Get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0],
) {
  return [
    'CommunityContent',
    '/CommunityContent/Get/{sort}/{mediaFilter}/{page}/',
    params,
    params2,
    params3,
  ] as const
}

export function getCommunityContentGetSortMediaFilterPageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CommunityContent.Get>[0],
  params2: Parameters<ReturnType<typeof client.CommunityContent.Get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommunityContentGetSortMediaFilterPageIndexQueryKey>
  >({
    queryKey: getCommunityContentGetSortMediaFilterPageIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.CommunityContent.Get(params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommunityContentGetSortMediaFilterPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CommunityContent.Get>[0],
  params2: Parameters<ReturnType<typeof client.CommunityContent.Get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunityContentGetSortMediaFilterPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommunityContentGetSortMediaFilterPageIndexQueryOptions<TData, TError>(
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

export function useSuspenseCommunityContentGetSortMediaFilterPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.CommunityContent.Get>[0],
  params2: Parameters<ReturnType<typeof client.CommunityContent.Get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunityContentGetSortMediaFilterPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommunityContentGetSortMediaFilterPageIndexQueryOptions<TData, TError>(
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

export function getTrendingCategoriesIndexQueryKey() {
  return ['Trending', '/Trending/Categories/'] as const
}

export function getTrendingCategoriesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Trending.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Trending.Categories.get>>['error'], null>,
>(options?: Parameters<typeof client.Trending.Categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Trending.Categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrendingCategoriesIndexQueryKey>
  >({
    queryKey: getTrendingCategoriesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Trending.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendingCategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Trending.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Trending.Categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Trending.Categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingCategoriesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Trending.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrendingCategoriesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrendingCategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Trending.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Trending.Categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Trending.Categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingCategoriesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Trending.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrendingCategoriesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrendingCategoriesCategoryIdPageNumberIndexQueryKey(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
) {
  return ['Trending', '/Trending/Categories/{categoryId}/{pageNumber}/', params, params2] as const
}

export function getTrendingCategoriesCategoryIdPageNumberIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrendingCategoriesCategoryIdPageNumberIndexQueryKey>
  >({
    queryKey: getTrendingCategoriesCategoryIdPageNumberIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Trending.Categories(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendingCategoriesCategoryIdPageNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingCategoriesCategoryIdPageNumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrendingCategoriesCategoryIdPageNumberIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrendingCategoriesCategoryIdPageNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingCategoriesCategoryIdPageNumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrendingCategoriesCategoryIdPageNumberIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey(
  params: Parameters<typeof client.Trending.Details>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Details>>[0],
) {
  return [
    'Trending',
    '/Trending/Details/{trendingEntryType}/{identifier}/',
    params,
    params2,
  ] as const
}

export function getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Details>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Details>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey>
  >({
    queryKey: getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Trending.Details(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrendingDetailsTrendingEntryTypeIdentifierIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Details>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Details>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrendingDetailsTrendingEntryTypeIdentifierIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Details>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Details>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFireteamClanGroupIdActiveCountIndexQueryKey(
  params: Parameters<typeof client.Fireteam.Clan>[0],
) {
  return ['Fireteam', '/Fireteam/Clan/{groupId}/ActiveCount/', params] as const
}

export function getFireteamClanGroupIdActiveCountIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  options?: Parameters<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFireteamClanGroupIdActiveCountIndexQueryKey>
  >({
    queryKey: getFireteamClanGroupIdActiveCountIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Fireteam.Clan(params).ActiveCount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFireteamClanGroupIdActiveCountIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFireteamClanGroupIdActiveCountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFireteamClanGroupIdActiveCountIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFireteamClanGroupIdActiveCountIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFireteamClanGroupIdActiveCountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFireteamClanGroupIdActiveCountIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
        >
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Fireteam',
    '/Fireteam/Clan/{groupId}/Available/{platform}/{activityType}/{dateRange}/{slotFilter}/{publicOnly}/{page}/',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    params7,
    keyArgs,
  ] as const
}

export function getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
        >
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
                >
              >
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey
    >
  >({
    queryKey:
      getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        params7,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Fireteam.Clan(params)
        .Available(params2)(params3)(params4)(params5)(params6)(params7)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
                    >
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
          >
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, params7, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
              >
            >
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
              >
            >
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>
                    >
                  >
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
          >
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, params6, params7, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey(
  params: Parameters<typeof client.Fireteam.Search.Available>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Fireteam',
    '/Fireteam/Search/Available/{platform}/{activityType}/{dateRange}/{slotFilter}/{page}/',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Search.Available>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey
    >
  >({
    queryKey: getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Fireteam.Search.Available(params)(params2)(params3)(
        params4,
      )(params5).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Search.Available>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Search.Available>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Fireteam',
    '/Fireteam/Clan/{groupId}/My/{platform}/{includeClosed}/{page}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey>
  >({
    queryKey: getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Fireteam.Clan(params)
        .My(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFireteamClanGroupIdMyPlatformIncludeClosedPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFireteamClanGroupIdMyPlatformIncludeClosedPageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0],
) {
  return ['Fireteam', '/Fireteam/Clan/{groupId}/Summary/{fireteamId}/', params, params2] as const
}

export function getFireteamClanGroupIdSummaryFireteamIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey>
  >({
    queryKey: getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Fireteam.Clan(params)
        .Summary(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFireteamClanGroupIdSummaryFireteamIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFireteamClanGroupIdSummaryFireteamIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFireteamClanGroupIdSummaryFireteamIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFireteamClanGroupIdSummaryFireteamIdIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSocialFriendsIndexQueryKey() {
  return ['Social', '/Social/Friends/'] as const
}

export function getSocialFriendsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.get>>['error'], null>,
>(options?: Parameters<typeof client.Social.Friends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSocialFriendsIndexQueryKey>
  >({
    queryKey: getSocialFriendsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Social.Friends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSocialFriendsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSocialFriendsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Social.Friends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSocialFriendsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSocialFriendsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSocialFriendsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Social.Friends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSocialFriendsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSocialFriendsRequestsIndexQueryKey() {
  return ['Social', '/Social/Friends/Requests/'] as const
}

export function getSocialFriendsRequestsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>['error'], null>,
>(options?: Parameters<typeof client.Social.Friends.Requests.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSocialFriendsRequestsIndexQueryKey>
  >({
    queryKey: getSocialFriendsRequestsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Social.Friends.Requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSocialFriendsRequestsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSocialFriendsRequestsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Social.Friends.Requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSocialFriendsRequestsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSocialFriendsRequestsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSocialFriendsRequestsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Social.Friends.Requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSocialFriendsRequestsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSocialFriendsAddMembershipIdIndexMutationKey() {
  return ['Social', '/Social/Friends/Add/{membershipId}/', 'POST'] as const
}

export function getPostSocialFriendsAddMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Social.Friends.Add>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocialFriendsAddMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Social.Friends.Add(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSocialFriendsAddMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Social.Friends.Add>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSocialFriendsAddMembershipIdIndexMutationOptions<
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

export function getPostSocialFriendsRequestsAcceptMembershipIdIndexMutationKey() {
  return ['Social', '/Social/Friends/Requests/Accept/{membershipId}/', 'POST'] as const
}

export function getPostSocialFriendsRequestsAcceptMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Social.Friends.Requests.Accept>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocialFriendsRequestsAcceptMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Social.Friends.Requests.Accept(params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSocialFriendsRequestsAcceptMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Social.Friends.Requests.Accept>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSocialFriendsRequestsAcceptMembershipIdIndexMutationOptions<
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

export function getPostSocialFriendsRequestsDeclineMembershipIdIndexMutationKey() {
  return ['Social', '/Social/Friends/Requests/Decline/{membershipId}/', 'POST'] as const
}

export function getPostSocialFriendsRequestsDeclineMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Social.Friends.Requests.Decline>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocialFriendsRequestsDeclineMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Social.Friends.Requests.Decline(params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSocialFriendsRequestsDeclineMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Social.Friends.Requests.Decline>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSocialFriendsRequestsDeclineMembershipIdIndexMutationOptions<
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

export function getPostSocialFriendsRemoveMembershipIdIndexMutationKey() {
  return ['Social', '/Social/Friends/Remove/{membershipId}/', 'POST'] as const
}

export function getPostSocialFriendsRemoveMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Social.Friends.Remove>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocialFriendsRemoveMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Social.Friends.Remove(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSocialFriendsRemoveMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Social.Friends.Remove>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSocialFriendsRemoveMembershipIdIndexMutationOptions<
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

export function getPostSocialFriendsRequestsRemoveMembershipIdIndexMutationKey() {
  return ['Social', '/Social/Friends/Requests/Remove/{membershipId}/', 'POST'] as const
}

export function getPostSocialFriendsRequestsRemoveMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Social.Friends.Requests.Remove>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSocialFriendsRequestsRemoveMembershipIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Social.Friends.Requests.Remove(params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSocialFriendsRequestsRemoveMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Social.Friends.Requests.Remove>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSocialFriendsRequestsRemoveMembershipIdIndexMutationOptions<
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

export function getSocialPlatformFriendsFriendPlatformPageIndexQueryKey(
  params: Parameters<typeof client.Social.PlatformFriends>[0],
  params2: Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0],
) {
  return ['Social', '/Social/PlatformFriends/{friendPlatform}/{page}/', params, params2] as const
}

export function getSocialPlatformFriendsFriendPlatformPageIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.PlatformFriends>[0],
  params2: Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSocialPlatformFriendsFriendPlatformPageIndexQueryKey>
  >({
    queryKey: getSocialPlatformFriendsFriendPlatformPageIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Social.PlatformFriends(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSocialPlatformFriendsFriendPlatformPageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.PlatformFriends>[0],
  params2: Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSocialPlatformFriendsFriendPlatformPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSocialPlatformFriendsFriendPlatformPageIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSocialPlatformFriendsFriendPlatformPageIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.PlatformFriends>[0],
  params2: Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSocialPlatformFriendsFriendPlatformPageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSocialPlatformFriendsFriendPlatformPageIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetAvailableLocalesIndexQueryKey() {
  return ['GetAvailableLocales', '/GetAvailableLocales/'] as const
}

export function getGetAvailableLocalesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>['error'], null>,
>(options?: Parameters<typeof client.GetAvailableLocales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetAvailableLocalesIndexQueryKey>
  >({
    queryKey: getGetAvailableLocalesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GetAvailableLocales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetAvailableLocalesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetAvailableLocalesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GetAvailableLocales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetAvailableLocalesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetAvailableLocalesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetAvailableLocalesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GetAvailableLocales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetAvailableLocalesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsIndexQueryKey() {
  return ['Settings', '/Settings/'] as const
}

export function getSettingsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: Parameters<typeof client.Settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsIndexQueryKey>
  >({
    queryKey: getSettingsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserSystemOverridesIndexQueryKey() {
  return ['UserSystemOverrides', '/UserSystemOverrides/'] as const
}

export function getUserSystemOverridesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>['error'], null>,
>(options?: Parameters<typeof client.UserSystemOverrides.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserSystemOverridesIndexQueryKey>
  >({
    queryKey: getUserSystemOverridesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.UserSystemOverrides.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserSystemOverridesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSystemOverridesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserSystemOverrides.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserSystemOverridesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserSystemOverridesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserSystemOverridesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserSystemOverrides.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserSystemOverridesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGlobalAlertsIndexQueryKey(
  options?: Parameters<typeof client.GlobalAlerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GlobalAlerts', '/GlobalAlerts/', keyArgs] as const
}

export function getGlobalAlertsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GlobalAlerts.get>>['error'], null>,
>(options?: Parameters<typeof client.GlobalAlerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalAlertsIndexQueryKey>
  >({
    queryKey: getGlobalAlertsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.GlobalAlerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGlobalAlertsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GlobalAlerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalAlertsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GlobalAlerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGlobalAlertsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGlobalAlertsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GlobalAlerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalAlertsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GlobalAlerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGlobalAlertsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
