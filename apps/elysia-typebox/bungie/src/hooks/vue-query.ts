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
  params: MaybeRefOrGetter<Parameters<typeof client.App.ApiUsage>[0]>,
  options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['App', '/App/ApiUsage/{applicationId}/', toValue(params), keyArgs] as const
}

export function getAppApiUsageApplicationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.App.ApiUsage>[0]>,
  options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppApiUsageApplicationIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.App.ApiUsage(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.App.ApiUsage>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppApiUsageApplicationIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppApiUsageApplicationIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.App.ApiUsage(toValue(params)).get({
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

export function getAppFirstPartyIndexQueryKey() {
  return ['App', '/App/FirstParty/'] as const
}

export function getAppFirstPartyIndexQueryOptions(
  options?: Parameters<typeof client.App.FirstParty.get>[0],
) {
  return {
    queryKey: getAppFirstPartyIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.App.FirstParty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppFirstPartyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.App.FirstParty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
          ReturnType<typeof getAppFirstPartyIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.App.FirstParty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppFirstPartyIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.App.FirstParty.get({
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

export function getUserGetBungieNetUserByIdIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetBungieNetUserById>[0]>,
) {
  return ['User', '/User/GetBungieNetUserById/{id}/', toValue(params)] as const
}

export function getUserGetBungieNetUserByIdIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetBungieNetUserById>[0]>,
  options?: Parameters<ReturnType<typeof client.User.GetBungieNetUserById>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserGetBungieNetUserByIdIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetBungieNetUserById(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetBungieNetUserById>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGetBungieNetUserByIdIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserGetBungieNetUserByIdIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetBungieNetUserById(toValue(params)).get({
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

export function getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0]>,
) {
  return [
    'User',
    '/User/GetSanitizedPlatformDisplayNames/{membershipId}/',
    toValue(params),
  ] as const
}

export function getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0]>,
  options?: Parameters<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetSanitizedPlatformDisplayNames(
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserGetSanitizedPlatformDisplayNamesMembershipIdIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetSanitizedPlatformDisplayNames(
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0]>,
) {
  return [
    'User',
    '/User/GetCredentialTypesForTargetAccount/{membershipId}/',
    toValue(params),
  ] as const
}

export function getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0]>,
  options?: Parameters<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetCredentialTypesForTargetAccount(
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserGetCredentialTypesForTargetAccountMembershipIdIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetCredentialTypesForTargetAccount(
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserGetAvailableThemesIndexQueryKey() {
  return ['User', '/User/GetAvailableThemes/'] as const
}

export function getUserGetAvailableThemesIndexQueryOptions(
  options?: Parameters<typeof client.User.GetAvailableThemes.get>[0],
) {
  return {
    queryKey: getUserGetAvailableThemesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetAvailableThemes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGetAvailableThemesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getUserGetAvailableThemesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetAvailableThemes.get({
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

export function getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetMembershipsById>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0]>,
) {
  return [
    'User',
    '/User/GetMembershipsById/{membershipId}/{membershipType}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetMembershipsById>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetMembershipsById(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetMembershipsById>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.User.GetMembershipsById>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserGetMembershipsByIdMembershipIdMembershipTypeIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetMembershipsById(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserGetMembershipsForCurrentUserIndexQueryKey() {
  return ['User', '/User/GetMembershipsForCurrentUser/'] as const
}

export function getUserGetMembershipsForCurrentUserIndexQueryOptions(
  options?: Parameters<typeof client.User.GetMembershipsForCurrentUser.get>[0],
) {
  return {
    queryKey: getUserGetMembershipsForCurrentUserIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetMembershipsForCurrentUser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGetMembershipsForCurrentUserIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getUserGetMembershipsForCurrentUserIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetMembershipsForCurrentUser.get({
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

export function getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0]
  >,
) {
  return [
    'User',
    '/User/GetMembershipFromHardLinkedCredential/{crType}/{credential}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.GetMembershipFromHardLinkedCredential(
        toValue(params),
      )(toValue(params2)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.GetMembershipFromHardLinkedCredential>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.GetMembershipFromHardLinkedCredential(
          toValue(params),
        )(toValue(params2)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.User.Search.Prefix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.User.Search.Prefix>>[0]>,
) {
  return [
    'User',
    '/User/Search/Prefix/{displayNamePrefix}/{page}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserSearchPrefixDisplayNamePrefixPageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.User.Search.Prefix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.User.Search.Prefix>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.User.Search.Prefix(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.Search.Prefix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.User.Search.Prefix>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserSearchPrefixDisplayNamePrefixPageIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.User.Search.Prefix(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.User.Search.GlobalName>[0]>) {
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
      const { data, error } = await client.User.Search.GlobalName(toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client.User.Search.GlobalName>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentType>[0]>,
) {
  return ['Content', '/Content/GetContentType/{type}/', toValue(params)] as const
}

export function getContentGetContentTypeTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentType>[0]>,
  options?: Parameters<ReturnType<typeof client.Content.GetContentType>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentGetContentTypeTypeIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.GetContentType(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentType>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentGetContentTypeTypeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContentGetContentTypeTypeIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.GetContentType(toValue(params)).get({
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

export function getContentGetContentByIdIdLocaleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentById>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Content.GetContentById>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Content',
    '/Content/GetContentById/{id}/{locale}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getContentGetContentByIdIdLocaleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentById>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Content.GetContentById>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getContentGetContentByIdIdLocaleIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.GetContentById(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentById>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Content.GetContentById>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContentGetContentByIdIdLocaleIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContentGetContentByIdIdLocaleIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.GetContentById(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentByTagAndType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Content',
    '/Content/GetContentByTagAndType/{tag}/{type}/{locale}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentByTagAndType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.GetContentByTagAndType(toValue(params))(
        toValue(params2),
      )(toValue(params3)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.GetContentByTagAndType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Content.GetContentByTagAndType>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContentGetContentByTagAndTypeTagTypeLocaleIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.GetContentByTagAndType(toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContentSearchLocaleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.Search>[0]>,
  options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/Search/{locale}/', toValue(params), keyArgs] as const
}

export function getContentSearchLocaleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.Search>[0]>,
  options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentSearchLocaleIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.Search(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.Search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentSearchLocaleIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContentSearchLocaleIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.Search(toValue(params)).get({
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

export function getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.SearchContentByTagAndType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Content',
    '/Content/SearchContentByTagAndType/{tag}/{type}/{locale}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.SearchContentByTagAndType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.SearchContentByTagAndType(toValue(params))(
        toValue(params2),
      )(toValue(params3)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.SearchContentByTagAndType>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Content.SearchContentByTagAndType>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContentSearchContentByTagAndTypeTagTypeLocaleIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.SearchContentByTagAndType(toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContentSearchHelpArticlesSearchtextSizeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.SearchHelpArticles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0]>,
) {
  return [
    'Content',
    '/Content/SearchHelpArticles/{searchtext}/{size}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContentSearchHelpArticlesSearchtextSizeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.SearchHelpArticles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getContentSearchHelpArticlesSearchtextSizeIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.SearchHelpArticles(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.SearchHelpArticles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContentSearchHelpArticlesSearchtextSizeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContentSearchHelpArticlesSearchtextSizeIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.SearchHelpArticles(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContentRssNewsArticlesPageTokenIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.Rss.NewsArticles>[0]>,
  options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/Rss/NewsArticles/{pageToken}/', toValue(params), keyArgs] as const
}

export function getContentRssNewsArticlesPageTokenIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Content.Rss.NewsArticles>[0]>,
  options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentRssNewsArticlesPageTokenIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Content.Rss.NewsArticles(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Content.Rss.NewsArticles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentRssNewsArticlesPageTokenIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContentRssNewsArticlesPageTokenIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Content.Rss.NewsArticles(toValue(params)).get({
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

export function getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetTopicsPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    keyArgs,
  ] as const
}

export function getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetTopicsPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetTopicsPaged(toValue(params))(toValue(params2))(
        toValue(params3),
      )(toValue(params4))(toValue(params5))(toValue(params6)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetTopicsPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetTopicsPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>
                    >
                  >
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
                  ReturnType<
                    ReturnType<
                      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>
                    >
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetTopicsPaged(toValue(params))(
          toValue(params2),
        )(toValue(params3))(toValue(params4))(toValue(params5))(toValue(params6)).get({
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

export function getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetCoreTopicsPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetCoreTopicsPaged/{page}/{sort}/{quickDate}/{categoryFilter}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetCoreTopicsPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetCoreTopicsPaged(toValue(params))(
        toValue(params2),
      )(toValue(params3))(toValue(params4)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetCoreTopicsPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetCoreTopicsPaged(toValue(params))(
          toValue(params2),
        )(toValue(params3))(toValue(params4)).get({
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

export function getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostsThreadedPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
        >
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    toValue(params7),
    keyArgs,
  ] as const
}

export function getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostsThreadedPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
        >
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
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
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetPostsThreadedPaged(toValue(params))(
        toValue(params2),
      )(toValue(params3))(toValue(params4))(toValue(params5))(toValue(params6))(
        toValue(params7),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostsThreadedPaged>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
      >
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>>>
        >
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<
                        ReturnType<
                          ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>
                        >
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<
                        ReturnType<
                          ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPaged>>
                        >
                      >
                    >
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          params7,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetPostsThreadedPaged(toValue(params))(
          toValue(params2),
        )(toValue(params3))(toValue(params4))(toValue(params5))(toValue(params6))(
          toValue(params7),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
        >
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    keyArgs,
  ] as const
}

export function getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
        >
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetPostsThreadedPagedFromChild(toValue(params))(
        toValue(params2),
      )(toValue(params3))(toValue(params4))(toValue(params5))(toValue(params6)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostsThreadedPagedFromChild>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.Forum.GetPostsThreadedPagedFromChild>>>
        >
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetPostsThreadedPagedFromChild(toValue(params))(
          toValue(params2),
        )(toValue(params3))(toValue(params4))(toValue(params5))(toValue(params6)).get({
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

export function getForumGetPostAndParentChildPostIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostAndParent>[0]>,
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Forum', '/Forum/GetPostAndParent/{childPostId}/', toValue(params), keyArgs] as const
}

export function getForumGetPostAndParentChildPostIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostAndParent>[0]>,
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0],
) {
  return {
    queryKey: computed(() => getForumGetPostAndParentChildPostIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetPostAndParent(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostAndParent>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getForumGetPostAndParentChildPostIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForumGetPostAndParentChildPostIdIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetPostAndParent(toValue(params)).get({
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

export function getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0]>,
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Forum',
    '/Forum/GetPostAndParentAwaitingApproval/{childPostId}/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0]>,
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetPostAndParentAwaitingApproval(
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForumGetPostAndParentAwaitingApprovalChildPostIdIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetPostAndParentAwaitingApproval(
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getForumGetTopicForContentContentIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetTopicForContent>[0]>,
) {
  return ['Forum', '/Forum/GetTopicForContent/{contentId}/', toValue(params)] as const
}

export function getForumGetTopicForContentContentIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetTopicForContent>[0]>,
  options?: Parameters<ReturnType<typeof client.Forum.GetTopicForContent>['get']>[0],
) {
  return {
    queryKey: computed(() => getForumGetTopicForContentContentIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetTopicForContent(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.GetTopicForContent>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getForumGetTopicForContentContentIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getForumGetTopicForContentContentIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetTopicForContent(toValue(params)).get({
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

export function getForumGetForumTagSuggestionsIndexQueryKey(
  options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Forum', '/Forum/GetForumTagSuggestions/', keyArgs] as const
}

export function getForumGetForumTagSuggestionsIndexQueryOptions(
  options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0],
) {
  return {
    queryKey: getForumGetForumTagSuggestionsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.GetForumTagSuggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getForumGetForumTagSuggestionsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getForumGetForumTagSuggestionsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.GetForumTagSuggestions.get({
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

export function getForumPollTopicIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.Poll>[0]>,
) {
  return ['Forum', '/Forum/Poll/{topicId}/', toValue(params)] as const
}

export function getForumPollTopicIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.Poll>[0]>,
  options?: Parameters<ReturnType<typeof client.Forum.Poll>['get']>[0],
) {
  return {
    queryKey: computed(() => getForumPollTopicIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Forum.Poll(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useForumPollTopicIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Forum.Poll>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getForumPollTopicIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getForumPollTopicIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Forum.Poll(toValue(params)).get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getGroupV2GetAvailableAvatarsIndexQueryOptions(
  options?: Parameters<typeof client.GroupV2.GetAvailableAvatars.get>[0],
) {
  return {
    queryKey: getGroupV2GetAvailableAvatarsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.GetAvailableAvatars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GetAvailableAvatarsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getGroupV2GetAvailableAvatarsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.GetAvailableAvatars.get({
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

export function getGroupV2GetAvailableThemesIndexQueryKey() {
  return ['GroupV2', '/GroupV2/GetAvailableThemes/'] as const
}

export function getGroupV2GetAvailableThemesIndexQueryOptions(
  options?: Parameters<typeof client.GroupV2.GetAvailableThemes.get>[0],
) {
  return {
    queryKey: getGroupV2GetAvailableThemesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.GetAvailableThemes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GetAvailableThemesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getGroupV2GetAvailableThemesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.GetAvailableThemes.get({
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

export function getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0]>,
) {
  return ['GroupV2', '/GroupV2/GetUserClanInviteSetting/{mType}/', toValue(params)] as const
}

export function getGroupV2GetUserClanInviteSettingMTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.GetUserClanInviteSetting(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GetUserClanInviteSettingMTypeIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.GetUserClanInviteSetting(toValue(params)).get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Recommended>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Recommended>>[0]>,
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
      const { data, error } = await client.GroupV2.Recommended(toValue(params))(
        toValue(params2),
      ).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Recommended>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Recommended>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']
            >[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GroupV2.Search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GroupV2.Search.post>[0]
            options?: Parameters<typeof client.GroupV2.Search.post>[1]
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

export function getGroupV2GroupIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/', toValue(params)] as const
}

export function getGroupV2GroupIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupV2GroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupV2NameGroupNameGroupTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Name>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Name>>[0]>,
) {
  return [
    'GroupV2',
    '/GroupV2/Name/{groupName}/{groupType}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGroupV2NameGroupNameGroupTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Name>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Name>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2NameGroupNameGroupTypeIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.Name(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Name>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Name>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2NameGroupNameGroupTypeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2NameGroupNameGroupTypeIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.Name(toValue(params))(toValue(params2)).get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GroupV2.NameV2.post>[0]
            options?: Parameters<typeof client.GroupV2.NameV2.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/OptionalConversations/', toValue(params)] as const
}

export function getGroupV2GroupIdOptionalConversationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdOptionalConversationsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .OptionalConversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdOptionalConversationsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdOptionalConversationsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .OptionalConversations.get({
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

export function getPostGroupV2GroupIdEditIndexMutationKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Edit/', 'POST'] as const
}

export function getPostGroupV2GroupIdEditIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client.GroupV2(toValue(params)).Edit.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client
        .GroupV2(toValue(params))
        .EditClanBanner.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client
        .GroupV2(toValue(params))
        .EditFounderOptions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
        .GroupV2(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>[0]
  >,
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
        .GroupV2(toValue(params))
        .OptionalConversations.Edit(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']
                >['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GroupV2', '/GroupV2/{groupId}/Members/', toValue(params), keyArgs] as const
}

export function getGroupV2GroupIdMembersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdMembersIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdMembersIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdMembersIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .Members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupV2GroupIdAdminsAndFounderIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/AdminsAndFounder/', toValue(params)] as const
}

export function getGroupV2GroupIdAdminsAndFounderIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdAdminsAndFounderIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .AdminsAndFounder.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdAdminsAndFounderIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdAdminsAndFounderIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .AdminsAndFounder.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
    >[0]
  >,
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
        .GroupV2(toValue(params))
        .Members(toValue(params2))(toValue(params3))
        .SetMembershipType(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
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
        .GroupV2(toValue(params))
        .Members(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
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
        .GroupV2(toValue(params))
        .Members(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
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
        .GroupV2(toValue(params))
        .Members(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.GroupV2>['Members']>
                >['Unban']['post']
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
        { mutationFn?: unknown }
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

export function getGroupV2GroupIdBannedIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/Banned/', toValue(params)] as const
}

export function getGroupV2GroupIdBannedIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['Banned']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdBannedIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Banned.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdBannedIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdBannedIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .Banned.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupV2GroupIdEditHistoryIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/EditHistory/', toValue(params)] as const
}

export function getGroupV2GroupIdEditHistoryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['EditHistory']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdEditHistoryIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .EditHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdEditHistoryIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdEditHistoryIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .EditHistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>>[0]
  >,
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
        .GroupV2(toValue(params))
        .Admin.AbdicateFoundership(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/Members/Pending/', toValue(params)] as const
}

export function getGroupV2GroupIdMembersPendingIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdMembersPendingIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.Pending.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdMembersPendingIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdMembersPendingIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .Members.Pending.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
) {
  return ['GroupV2', '/GroupV2/{groupId}/Members/InvitedIndividuals/', toValue(params)] as const
}

export function getGroupV2GroupIdMembersInvitedIndividualsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: Parameters<
    ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.InvitedIndividuals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupV2GroupIdMembersInvitedIndividualsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .GroupV2(toValue(params))
          .Members.InvitedIndividuals.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.ApproveAll.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.DenyAll.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.ApproveList.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']['Approve']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>[0]
  >,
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
        .GroupV2(toValue(params))
        .Members.Approve(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2>['Members']['Approve']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>
              >['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>) {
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
      const { data, error } = await client
        .GroupV2(toValue(params))
        .Members.DenyList.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.User>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.User>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0]
  >,
) {
  return [
    'GroupV2',
    '/GroupV2/User/{membershipType}/{membershipId}/{filter}/{groupType}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.User>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.User>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.User(toValue(params))(toValue(params2))(
        toValue(params3),
      )(toValue(params4)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.User>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.User>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.GroupV2.User>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.User(toValue(params))(toValue(params2))(
          toValue(params3),
        )(toValue(params4)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Recover>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Recover>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0]>,
) {
  return [
    'GroupV2',
    '/GroupV2/Recover/{membershipType}/{membershipId}/{groupType}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Recover>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Recover>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.Recover(toValue(params))(toValue(params2))(
        toValue(params3),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.Recover>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.Recover>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.Recover(toValue(params))(toValue(params2))(
          toValue(params3),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.User.Potential>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0]
  >,
) {
  return [
    'GroupV2',
    '/GroupV2/User/Potential/{membershipType}/{membershipId}/{filter}/{groupType}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.User.Potential>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GroupV2.User.Potential(toValue(params))(
        toValue(params2),
      )(toValue(params3))(toValue(params4)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2.User.Potential>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.GroupV2.User.Potential>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GroupV2.User.Potential(toValue(params))(
          toValue(params2),
        )(toValue(params3))(toValue(params4)).get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>>[0]
  >,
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
        .GroupV2(toValue(params))
        .Members.IndividualInvite(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
    >[0]
  >,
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
        .GroupV2(toValue(params))
        .Members.IndividualInviteCancel(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.GroupV2>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.ApplyMissingOffers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>[0]
  >,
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
      const { data, error } = await client.Tokens.Partner.ApplyMissingOffers(toValue(params))(
        toValue(params2),
      ).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.ApplyMissingOffers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.History>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0]>,
) {
  return [
    'Tokens',
    '/Tokens/Partner/History/{partnerApplicationId}/{targetBnetMembershipId}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.History>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tokens.Partner.History(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.History>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Tokens.Partner.History>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tokens.Partner.History(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.History>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0]
  >,
) {
  return [
    'Tokens',
    '/Tokens/Partner/History/{targetBnetMembershipId}/Application/{partnerApplicationId}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.History>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tokens.Partner.History(toValue(params))
        .Application(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Partner.History>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Partner.History>['Application']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tokens.Partner.History(toValue(params))
          .Application(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0]>,
) {
  return ['Tokens', '/Tokens/Rewards/GetRewardsForUser/{membershipId}/', toValue(params)] as const
}

export function getTokensRewardsGetRewardsForUserMembershipIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0]>,
  options?: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tokens.Rewards.GetRewardsForUser(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTokensRewardsGetRewardsForUserMembershipIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tokens.Rewards.GetRewardsForUser(toValue(params)).get({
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

export function getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0]
  >,
) {
  return [
    'Tokens',
    '/Tokens/Rewards/GetRewardsForPlatformUser/{membershipId}/{membershipType}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tokens.Rewards.GetRewardsForPlatformUser(
        toValue(params),
      )(toValue(params2)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>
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
                  ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tokens.Rewards.GetRewardsForPlatformUser(
          toValue(params),
        )(toValue(params2)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTokensRewardsBungieRewardsIndexQueryKey() {
  return ['Tokens', '/Tokens/Rewards/BungieRewards/'] as const
}

export function getTokensRewardsBungieRewardsIndexQueryOptions(
  options?: Parameters<typeof client.Tokens.Rewards.BungieRewards.get>[0],
) {
  return {
    queryKey: getTokensRewardsBungieRewardsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Tokens.Rewards.BungieRewards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensRewardsBungieRewardsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getTokensRewardsBungieRewardsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Tokens.Rewards.BungieRewards.get({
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

export function getDestiny2ManifestIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Manifest/'] as const
}

export function getDestiny2ManifestIndexQueryOptions(
  options?: Parameters<typeof client.Destiny2.Manifest.get>[0],
) {
  return {
    queryKey: getDestiny2ManifestIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Manifest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2ManifestIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Manifest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDestiny2ManifestIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Manifest.get({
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

export function getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Manifest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0]>,
) {
  return [
    'Destiny2',
    '/Destiny2/Manifest/{entityType}/{hashIdentifier}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDestiny2ManifestEntityTypeHashIdentifierIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Manifest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Manifest(toValue(params))(toValue(params2)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Manifest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2ManifestEntityTypeHashIdentifierIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Manifest(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.SearchDestinyPlayerByBungieName>[0]>) {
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
      const { data, error } = await client.Destiny2.SearchDestinyPlayerByBungieName(
        toValue(params),
      ).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.SearchDestinyPlayerByBungieName>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{membershipId}/LinkedProfiles/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .LinkedProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .LinkedProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileDestinyMembershipIdIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .Character(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .Character(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Clan>[0]>,
) {
  return ['Destiny2', '/Destiny2/Clan/{groupId}/WeeklyRewardState/', toValue(params)] as const
}

export function getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Clan>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>[0],
) {
  return {
    queryKey: computed(() => getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Clan(toValue(params)).WeeklyRewardState.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Clan>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDestiny2ClanGroupIdWeeklyRewardStateIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Clan(toValue(params)).WeeklyRewardState.get({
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

export function getDestiny2ClanClanBannerDictionaryIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Clan/ClanBannerDictionary/'] as const
}

export function getDestiny2ClanClanBannerDictionaryIndexQueryOptions(
  options?: Parameters<typeof client.Destiny2.Clan.ClanBannerDictionary.get>[0],
) {
  return {
    queryKey: getDestiny2ClanClanBannerDictionaryIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Clan.ClanBannerDictionary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2ClanClanBannerDictionaryIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDestiny2ClanClanBannerDictionaryIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Clan.ClanBannerDictionary.get({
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

export function getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Item/{itemInstanceId}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .Item(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .Item(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
    >['Vendors']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .Character(toValue(params3))
        .Vendors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .Character(toValue(params3))
          .Vendors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .Character(toValue(params3))
        .Vendors(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['Vendors']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .Character(toValue(params3))
          .Vendors(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getDestiny2VendorsIndexQueryOptions(
  options?: Parameters<typeof client.Destiny2.Vendors.get>[0],
) {
  return {
    queryKey: getDestiny2VendorsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Vendors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDestiny2VendorsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
          ReturnType<typeof getDestiny2VendorsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDestiny2VendorsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Vendors.get({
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

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Collectibles']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Collectibles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Collectibles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Profile(toValue(params2))
        .Character(toValue(params3))
        .Collectibles(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Collectibles']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Profile(toValue(params2))
          .Character(toValue(params3))
          .Collectibles(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post
            >[0]
            options?: Parameters<
              typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post
            >[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0]>,
) {
  return [
    'Destiny2',
    '/Destiny2/Stats/PostGameCarnageReport/{activityId}/',
    toValue(params),
  ] as const
}

export function getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>[0],
) {
  return {
    queryKey: computed(() => getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Stats.PostGameCarnageReport(
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2StatsPostGameCarnageReportActivityIdIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Stats.PostGameCarnageReport(
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0]>) {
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
      const { data, error } = await client.Destiny2.Stats.PostGameCarnageReport(
        toValue(params),
      ).Report.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDestiny2StatsDefinitionIndexQueryOptions(
  options?: Parameters<typeof client.Destiny2.Stats.Definition.get>[0],
) {
  return {
    queryKey: getDestiny2StatsDefinitionIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Stats.Definition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2StatsDefinitionIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getDestiny2StatsDefinitionIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Stats.Definition.get({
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

export function getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/Stats/Leaderboards/Clans/{groupId}/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDestiny2StatsLeaderboardsClansGroupIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Stats.Leaderboards.Clans(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2StatsLeaderboardsClansGroupIdIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Stats.Leaderboards.Clans(toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/Stats/AggregateClanStats/{groupId}/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDestiny2StatsAggregateClanStatsGroupIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Stats.AggregateClanStats(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2StatsAggregateClanStatsGroupIdIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Stats.AggregateClanStats(toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Stats/Leaderboards/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Account(toValue(params2))
        .Stats.Leaderboards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Account(toValue(params2))
          .Stats.Leaderboards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.Leaderboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/Stats/Leaderboards/{membershipType}/{destinyMembershipId}/{characterId}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.Leaderboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Stats.Leaderboards(toValue(params))(
        toValue(params2),
      )(toValue(params3)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Stats.Leaderboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Stats.Leaderboards(toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2ArmorySearchTypeSearchTermIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Armory.Search>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/Armory/Search/{type}/{searchTerm}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDestiny2ArmorySearchTypeSearchTermIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Armory.Search>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2ArmorySearchTypeSearchTermIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Armory.Search(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Armory.Search>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2.Armory.Search>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2ArmorySearchTypeSearchTermIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2ArmorySearchTypeSearchTermIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Armory.Search(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Account(toValue(params2))
        .Character(toValue(params3))
        .Stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Account(toValue(params2))
          .Character(toValue(params3))
          .Stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Stats/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Account(toValue(params2))
        .Stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Account(toValue(params2))
          .Stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['Activities']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Account(toValue(params2))
        .Character(toValue(params3))
        .Stats.Activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Account(toValue(params2))
          .Character(toValue(params3))
          .Stats.Activities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
) {
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/UniqueWeapons/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['UniqueWeapons']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Account(toValue(params2))
        .Character(toValue(params3))
        .Stats.UniqueWeapons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Account(toValue(params2))
          .Character(toValue(params3))
          .Stats.UniqueWeapons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
) {
  return [
    'Destiny2',
    '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/AggregateActivityStats/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
    >['Stats']['AggregateActivityStats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Destiny2(toValue(params))
        .Account(toValue(params2))
        .Character(toValue(params3))
        .Stats.AggregateActivityStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Destiny2>['Account']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Destiny2(toValue(params))
          .Account(toValue(params2))
          .Character(toValue(params3))
          .Stats.AggregateActivityStats.get({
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

export function getDestiny2MilestonesMilestoneHashContentIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Milestones>[0]>,
) {
  return ['Destiny2', '/Destiny2/Milestones/{milestoneHash}/Content/', toValue(params)] as const
}

export function getDestiny2MilestonesMilestoneHashContentIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Milestones>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>[0],
) {
  return {
    queryKey: computed(() => getDestiny2MilestonesMilestoneHashContentIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Milestones(toValue(params)).Content.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Milestones>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2MilestonesMilestoneHashContentIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDestiny2MilestonesMilestoneHashContentIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Milestones(toValue(params)).Content.get({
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

export function getDestiny2MilestonesIndexQueryKey() {
  return ['Destiny2', '/Destiny2/Milestones/'] as const
}

export function getDestiny2MilestonesIndexQueryOptions(
  options?: Parameters<typeof client.Destiny2.Milestones.get>[0],
) {
  return {
    queryKey: getDestiny2MilestonesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Milestones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2MilestonesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Destiny2.Milestones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDestiny2MilestonesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Milestones.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Awa.GetActionToken>[0]>,
) {
  return ['Destiny2', '/Destiny2/Awa/GetActionToken/{correlationId}/', toValue(params)] as const
}

export function getDestiny2AwaGetActionTokenCorrelationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Awa.GetActionToken>[0]>,
  options?: Parameters<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>[0],
) {
  return {
    queryKey: computed(() => getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Destiny2.Awa.GetActionToken(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Destiny2.Awa.GetActionToken>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDestiny2AwaGetActionTokenCorrelationIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Destiny2.Awa.GetActionToken(toValue(params)).get({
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

export function getCommunityContentGetSortMediaFilterPageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.CommunityContent.Get>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CommunityContent.Get>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0]
  >,
) {
  return [
    'CommunityContent',
    '/CommunityContent/Get/{sort}/{mediaFilter}/{page}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCommunityContentGetSortMediaFilterPageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.CommunityContent.Get>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CommunityContent.Get>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommunityContentGetSortMediaFilterPageIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.CommunityContent.Get(toValue(params))(toValue(params2))(
        toValue(params3),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.CommunityContent.Get>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.CommunityContent.Get>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommunityContentGetSortMediaFilterPageIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommunityContentGetSortMediaFilterPageIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.CommunityContent.Get(toValue(params))(
          toValue(params2),
        )(toValue(params3)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrendingCategoriesIndexQueryKey() {
  return ['Trending', '/Trending/Categories/'] as const
}

export function getTrendingCategoriesIndexQueryOptions(
  options?: Parameters<typeof client.Trending.Categories.get>[0],
) {
  return {
    queryKey: getTrendingCategoriesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Trending.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Trending.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Trending.Categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendingCategoriesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Trending.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrendingCategoriesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Trending.Categories.get({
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

export function getTrendingCategoriesCategoryIdPageNumberIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Trending.Categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Trending.Categories>>[0]>,
) {
  return [
    'Trending',
    '/Trending/Categories/{categoryId}/{pageNumber}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTrendingCategoriesCategoryIdPageNumberIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Trending.Categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Trending.Categories>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTrendingCategoriesCategoryIdPageNumberIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Trending.Categories(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Trending.Categories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Trending.Categories>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendingCategoriesCategoryIdPageNumberIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTrendingCategoriesCategoryIdPageNumberIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Trending.Categories(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Trending.Details>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Trending.Details>>[0]>,
) {
  return [
    'Trending',
    '/Trending/Details/{trendingEntryType}/{identifier}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Trending.Details>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Trending.Details>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Trending.Details(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Trending.Details>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Trending.Details>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTrendingDetailsTrendingEntryTypeIdentifierIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Trending.Details(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFireteamClanGroupIdActiveCountIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
) {
  return ['Fireteam', '/Fireteam/Clan/{groupId}/ActiveCount/', toValue(params)] as const
}

export function getFireteamClanGroupIdActiveCountIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  options?: Parameters<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>[0],
) {
  return {
    queryKey: computed(() => getFireteamClanGroupIdActiveCountIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Fireteam.Clan(toValue(params)).ActiveCount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFireteamClanGroupIdActiveCountIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFireteamClanGroupIdActiveCountIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Fireteam.Clan(toValue(params)).ActiveCount.get({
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

export function getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
        >
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    toValue(params7),
    keyArgs,
  ] as const
}

export function getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
        >
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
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
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Fireteam.Clan(toValue(params))
        .Available(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
          toValue(params6),
        )(toValue(params7))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['Available']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
      >
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Available']>>>
        >
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          params7,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Fireteam.Clan(toValue(params))
          .Available(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
            toValue(params6),
          )(toValue(params7))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Search.Available>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Search.Available>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Fireteam.Search.Available(toValue(params))(
        toValue(params2),
      )(toValue(params3))(toValue(params4))(toValue(params5)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Search.Available>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Search.Available>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Fireteam.Search.Available(toValue(params))(
          toValue(params2),
        )(toValue(params3))(toValue(params4))(toValue(params5)).get({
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

export function getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Fireteam',
    '/Fireteam/Clan/{groupId}/My/{platform}/{includeClosed}/{page}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Fireteam.Clan(toValue(params))
        .My(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['My']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Fireteam.Clan(toValue(params))
          .My(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0]>,
) {
  return [
    'Fireteam',
    '/Fireteam/Clan/{groupId}/Summary/{fireteamId}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFireteamClanGroupIdSummaryFireteamIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Fireteam.Clan(toValue(params))
        .Summary(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Fireteam.Clan>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFireteamClanGroupIdSummaryFireteamIdIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Fireteam.Clan(toValue(params))
          .Summary(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSocialFriendsIndexQueryKey() {
  return ['Social', '/Social/Friends/'] as const
}

export function getSocialFriendsIndexQueryOptions(
  options?: Parameters<typeof client.Social.Friends.get>[0],
) {
  return {
    queryKey: getSocialFriendsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Social.Friends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSocialFriendsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
          ReturnType<typeof getSocialFriendsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Social.Friends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSocialFriendsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Social.Friends.get({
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

export function getSocialFriendsRequestsIndexQueryKey() {
  return ['Social', '/Social/Friends/Requests/'] as const
}

export function getSocialFriendsRequestsIndexQueryOptions(
  options?: Parameters<typeof client.Social.Friends.Requests.get>[0],
) {
  return {
    queryKey: getSocialFriendsRequestsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Social.Friends.Requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSocialFriendsRequestsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Social.Friends.Requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSocialFriendsRequestsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Social.Friends.Requests.get({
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

export function getPostSocialFriendsAddMembershipIdIndexMutationKey() {
  return ['Social', '/Social/Friends/Add/{membershipId}/', 'POST'] as const
}

export function getPostSocialFriendsAddMembershipIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Add>[0]>) {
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
      const { data, error } = await client.Social.Friends.Add(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Add>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Requests.Accept>[0]>) {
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
      const { data, error } = await client.Social.Friends.Requests.Accept(toValue(params)).post(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Requests.Accept>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.Social.Friends.Requests.Accept>['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Requests.Decline>[0]>) {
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
      const { data, error } = await client.Social.Friends.Requests.Decline(toValue(params)).post(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Requests.Decline>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.Social.Friends.Requests.Decline>['post']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Remove>[0]>) {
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
      const { data, error } = await client.Social.Friends.Remove(toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Remove>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Requests.Remove>[0]>) {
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
      const { data, error } = await client.Social.Friends.Requests.Remove(toValue(params)).post(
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.Friends.Requests.Remove>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.Social.Friends.Requests.Remove>['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.PlatformFriends>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0]>,
) {
  return [
    'Social',
    '/Social/PlatformFriends/{friendPlatform}/{page}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSocialPlatformFriendsFriendPlatformPageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Social.PlatformFriends>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSocialPlatformFriendsFriendPlatformPageIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Social.PlatformFriends(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.Social.PlatformFriends>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSocialPlatformFriendsFriendPlatformPageIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSocialPlatformFriendsFriendPlatformPageIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Social.PlatformFriends(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGetAvailableLocalesIndexQueryKey() {
  return ['GetAvailableLocales', '/GetAvailableLocales/'] as const
}

export function getGetAvailableLocalesIndexQueryOptions(
  options?: Parameters<typeof client.GetAvailableLocales.get>[0],
) {
  return {
    queryKey: getGetAvailableLocalesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GetAvailableLocales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.GetAvailableLocales.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetAvailableLocalesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GetAvailableLocales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetAvailableLocalesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GetAvailableLocales.get({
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

export function getSettingsIndexQueryKey() {
  return ['Settings', '/Settings/'] as const
}

export function getSettingsIndexQueryOptions(options?: Parameters<typeof client.Settings.get>[0]) {
  return {
    queryKey: getSettingsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Settings.get({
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

export function getUserSystemOverridesIndexQueryKey() {
  return ['UserSystemOverrides', '/UserSystemOverrides/'] as const
}

export function getUserSystemOverridesIndexQueryOptions(
  options?: Parameters<typeof client.UserSystemOverrides.get>[0],
) {
  return {
    queryKey: getUserSystemOverridesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.UserSystemOverrides.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.UserSystemOverrides.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserSystemOverridesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.UserSystemOverrides.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserSystemOverridesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.UserSystemOverrides.get({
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

export function getGlobalAlertsIndexQueryKey(
  options?: Parameters<typeof client.GlobalAlerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GlobalAlerts', '/GlobalAlerts/', keyArgs] as const
}

export function getGlobalAlertsIndexQueryOptions(
  options?: Parameters<typeof client.GlobalAlerts.get>[0],
) {
  return {
    queryKey: getGlobalAlertsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.GlobalAlerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGlobalAlertsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.GlobalAlerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
          ReturnType<typeof getGlobalAlertsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.GlobalAlerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGlobalAlertsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.GlobalAlerts.get({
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
