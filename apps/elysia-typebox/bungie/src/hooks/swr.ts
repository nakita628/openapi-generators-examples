import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAppApiUsageApplicationIdIndexKey(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['App', '/App/ApiUsage/{applicationId}/', params, keyArgs] as const
}

export function useGetAppApiUsageApplicationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppApiUsageApplicationIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.App.ApiUsage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppApiUsageApplicationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.App.ApiUsage>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.App.ApiUsage>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppApiUsageApplicationIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.App.ApiUsage>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.App.ApiUsage(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppFirstPartyIndexKey() {
  return ['App', '/App/FirstParty/'] as const
}

export function useGetAppFirstPartyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.App.FirstParty.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.App.FirstParty.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAppFirstPartyIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.App.FirstParty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppFirstPartyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.App.FirstParty.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.App.FirstParty.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAppFirstPartyIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.App.FirstParty.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.App.FirstParty.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetBungieNetUserByIdIdIndexKey(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
) {
  return ['User', '/User/GetBungieNetUserById/{id}/', params] as const
}

export function useGetUserGetBungieNetUserByIdIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.User.GetBungieNetUserById>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetBungieNetUserByIdIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.GetBungieNetUserById(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetBungieNetUserByIdIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetBungieNetUserById>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.User.GetBungieNetUserById>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetBungieNetUserByIdIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetBungieNetUserById>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.GetBungieNetUserById(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetSanitizedPlatformDisplayNamesMembershipIdIndexKey(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
) {
  return ['User', '/User/GetSanitizedPlatformDisplayNames/{membershipId}/', params] as const
}

export function useGetUserGetSanitizedPlatformDisplayNamesMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetSanitizedPlatformDisplayNamesMembershipIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetSanitizedPlatformDisplayNames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetSanitizedPlatformDisplayNamesMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetSanitizedPlatformDisplayNames>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetSanitizedPlatformDisplayNamesMembershipIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.GetSanitizedPlatformDisplayNames>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetSanitizedPlatformDisplayNames(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetCredentialTypesForTargetAccountMembershipIdIndexKey(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
) {
  return ['User', '/User/GetCredentialTypesForTargetAccount/{membershipId}/', params] as const
}

export function useGetUserGetCredentialTypesForTargetAccountMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetCredentialTypesForTargetAccountMembershipIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetCredentialTypesForTargetAccount(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetCredentialTypesForTargetAccountMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.GetCredentialTypesForTargetAccount>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetCredentialTypesForTargetAccountMembershipIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.User.GetCredentialTypesForTargetAccount>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetCredentialTypesForTargetAccount(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetAvailableThemesIndexKey() {
  return ['User', '/User/GetAvailableThemes/'] as const
}

export function useGetUserGetAvailableThemesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.User.GetAvailableThemes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetAvailableThemesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.GetAvailableThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetAvailableThemesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.User.GetAvailableThemes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetAvailableThemesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.User.GetAvailableThemes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.GetAvailableThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetMembershipsByIdMembershipIdMembershipTypeIndexKey(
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

export function useGetUserGetMembershipsByIdMembershipIdMembershipTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetMembershipsByIdMembershipIdMembershipTypeIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetMembershipsById(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetMembershipsByIdMembershipIdMembershipTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetMembershipsByIdMembershipIdMembershipTypeIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.GetMembershipsById>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetMembershipsById(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetMembershipsForCurrentUserIndexKey() {
  return ['User', '/User/GetMembershipsForCurrentUser/'] as const
}

export function useGetUserGetMembershipsForCurrentUserIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.User.GetMembershipsForCurrentUser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetMembershipsForCurrentUserIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.GetMembershipsForCurrentUser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetMembershipsForCurrentUserIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.User.GetMembershipsForCurrentUser.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetMembershipsForCurrentUserIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.User.GetMembershipsForCurrentUser.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.GetMembershipsForCurrentUser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexKey(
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

export function useGetUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetMembershipFromHardLinkedCredential(params)(params2).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserGetMembershipFromHardLinkedCredentialCrTypeCredentialIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.User.GetMembershipFromHardLinkedCredential>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.User.GetMembershipFromHardLinkedCredential(params)(params2).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserSearchPrefixDisplayNamePrefixPageIndexKey(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
) {
  return ['User', '/User/Search/Prefix/{displayNamePrefix}/{page}/', params, params2] as const
}

export function useGetUserSearchPrefixDisplayNamePrefixPageIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSearchPrefixDisplayNamePrefixPageIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.Search.Prefix(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSearchPrefixDisplayNamePrefixPageIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.Search.Prefix>[0],
  params2: Parameters<ReturnType<typeof client.User.Search.Prefix>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSearchPrefixDisplayNamePrefixPageIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.User.Search.Prefix>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.User.Search.Prefix(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserSearchGlobalNamePageIndexKey() {
  return ['User', '/User/Search/GlobalName/{page}/', 'POST'] as const
}

export function usePostUserSearchGlobalNamePageIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.User.Search.GlobalName>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[0]
        options?: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserSearchGlobalNamePageIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.User.Search.GlobalName>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[0]
        options?: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[0]
            options?: Parameters<ReturnType<typeof client.User.Search.GlobalName>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.User.Search.GlobalName(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContentGetContentTypeTypeIndexKey(
  params: Parameters<typeof client.Content.GetContentType>[0],
) {
  return ['Content', '/Content/GetContentType/{type}/', params] as const
}

export function useGetContentGetContentTypeTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Content.GetContentType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentGetContentTypeTypeIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Content.GetContentType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentGetContentTypeTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.GetContentType>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Content.GetContentType>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentGetContentTypeTypeIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.GetContentType>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Content.GetContentType(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentGetContentByIdIdLocaleIndexKey(
  params: Parameters<typeof client.Content.GetContentById>[0],
  params2: Parameters<ReturnType<typeof client.Content.GetContentById>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/GetContentById/{id}/{locale}/', params, params2, keyArgs] as const
}

export function useGetContentGetContentByIdIdLocaleIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentGetContentByIdIdLocaleIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.GetContentById(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentGetContentByIdIdLocaleIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentGetContentByIdIdLocaleIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentById>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.GetContentById(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentGetContentByTagAndTypeTagTypeLocaleIndexKey(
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

export function useGetContentGetContentByTagAndTypeTagTypeLocaleIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentGetContentByTagAndTypeTagTypeLocaleIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.GetContentByTagAndType(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentGetContentByTagAndTypeTagTypeLocaleIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentGetContentByTagAndTypeTagTypeLocaleIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.Content.GetContentByTagAndType>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.GetContentByTagAndType(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentSearchLocaleIndexKey(
  params: Parameters<typeof client.Content.Search>[0],
  options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/Search/{locale}/', params, keyArgs] as const
}

export function useGetContentSearchLocaleIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentSearchLocaleIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Content.Search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentSearchLocaleIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Content.Search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentSearchLocaleIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Content.Search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentSearchContentByTagAndTypeTagTypeLocaleIndexKey(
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

export function useGetContentSearchContentByTagAndTypeTagTypeLocaleIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentSearchContentByTagAndTypeTagTypeLocaleIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.SearchContentByTagAndType(params)(params2)(params3).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentSearchContentByTagAndTypeTagTypeLocaleIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentSearchContentByTagAndTypeTagTypeLocaleIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Content.SearchContentByTagAndType>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.SearchContentByTagAndType(params)(params2)(params3).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentSearchHelpArticlesSearchtextSizeIndexKey(
  params: Parameters<typeof client.Content.SearchHelpArticles>[0],
  params2: Parameters<ReturnType<typeof client.Content.SearchHelpArticles>>[0],
) {
  return ['Content', '/Content/SearchHelpArticles/{searchtext}/{size}/', params, params2] as const
}

export function useGetContentSearchHelpArticlesSearchtextSizeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentSearchHelpArticlesSearchtextSizeIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.SearchHelpArticles(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentSearchHelpArticlesSearchtextSizeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentSearchHelpArticlesSearchtextSizeIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Content.SearchHelpArticles>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Content.SearchHelpArticles(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentRssNewsArticlesPageTokenIndexKey(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Content', '/Content/Rss/NewsArticles/{pageToken}/', params, keyArgs] as const
}

export function useGetContentRssNewsArticlesPageTokenIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentRssNewsArticlesPageTokenIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Content.Rss.NewsArticles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentRssNewsArticlesPageTokenIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Content.Rss.NewsArticles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentRssNewsArticlesPageTokenIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Content.Rss.NewsArticles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Content.Rss.NewsArticles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexKey(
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

export function useGetForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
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
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetTopicsPaged(params)(params2)(params3)(params4)(params5)(
            params6,
          ).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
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
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetTopicsPaged>>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetTopicsPaged(params)(params2)(params3)(params4)(params5)(
            params6,
          ).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexKey(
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

export function useGetForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetCoreTopicsPaged(params)(params2)(params3)(params4).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.Forum.GetCoreTopicsPaged>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetCoreTopicsPaged(params)(params2)(params3)(params4).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexKey(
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

export function useGetForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
            params7,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetPostsThreadedPaged(params)(params2)(params3)(params4)(params5)(
            params6,
          )(params7).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
            params7,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetPostsThreadedPaged(params)(params2)(params3)(params4)(params5)(
            params6,
          )(params7).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexKey(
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

export function useGetForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetPostsThreadedPagedFromChild(params)(params2)(params3)(params4)(
            params5,
          )(params6).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetPostsThreadedPagedFromChild(params)(params2)(params3)(params4)(
            params5,
          )(params6).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetPostAndParentChildPostIdIndexKey(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Forum', '/Forum/GetPostAndParent/{childPostId}/', params, keyArgs] as const
}

export function useGetForumGetPostAndParentChildPostIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostAndParentChildPostIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.GetPostAndParent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetPostAndParentChildPostIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostAndParentChildPostIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetPostAndParent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.GetPostAndParent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetPostAndParentAwaitingApprovalChildPostIdIndexKey(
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

export function useGetForumGetPostAndParentAwaitingApprovalChildPostIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostAndParentAwaitingApprovalChildPostIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetPostAndParentAwaitingApproval(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetPostAndParentAwaitingApprovalChildPostIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetPostAndParentAwaitingApproval>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetPostAndParentAwaitingApprovalChildPostIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Forum.GetPostAndParentAwaitingApproval>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Forum.GetPostAndParentAwaitingApproval(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetTopicForContentContentIdIndexKey(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
) {
  return ['Forum', '/Forum/GetTopicForContent/{contentId}/', params] as const
}

export function useGetForumGetTopicForContentContentIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.GetTopicForContent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetTopicForContentContentIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.GetTopicForContent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetTopicForContentContentIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Forum.GetTopicForContent>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.GetTopicForContent>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetTopicForContentContentIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.GetTopicForContent>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.GetTopicForContent(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumGetForumTagSuggestionsIndexKey(
  options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Forum', '/Forum/GetForumTagSuggestions/', keyArgs] as const
}

export function useGetForumGetForumTagSuggestionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetForumTagSuggestionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.GetForumTagSuggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumGetForumTagSuggestionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Forum.GetForumTagSuggestions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumGetForumTagSuggestionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Forum.GetForumTagSuggestions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.GetForumTagSuggestions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForumPollTopicIdIndexKey(params: Parameters<typeof client.Forum.Poll>[0]) {
  return ['Forum', '/Forum/Poll/{topicId}/', params] as const
}

export function useGetForumPollTopicIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Forum.Poll>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.Poll>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumPollTopicIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.Poll(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForumPollTopicIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Forum.Poll>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Forum.Poll>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForumPollTopicIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Forum.Poll>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Forum.Poll(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostForumRecruitSummariesIndexKey() {
  return ['Forum', '/Forum/Recruit/Summaries/', 'POST'] as const
}

export function usePostForumRecruitSummariesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Forum.Recruit.Summaries.post>[0]
      options?: Parameters<typeof client.Forum.Recruit.Summaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForumRecruitSummariesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Forum.Recruit.Summaries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Forum.Recruit.Summaries.post>[0]
        options?: Parameters<typeof client.Forum.Recruit.Summaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Forum.Recruit.Summaries.post>[0]
            options?: Parameters<typeof client.Forum.Recruit.Summaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Forum.Recruit.Summaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2GetAvailableAvatarsIndexKey() {
  return ['GroupV2', '/GroupV2/GetAvailableAvatars/'] as const
}

export function useGetGroupV2GetAvailableAvatarsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GroupV2.GetAvailableAvatars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GetAvailableAvatarsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2.GetAvailableAvatars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GetAvailableAvatarsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GroupV2.GetAvailableAvatars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GetAvailableAvatarsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.GroupV2.GetAvailableAvatars.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2.GetAvailableAvatars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2GetAvailableThemesIndexKey() {
  return ['GroupV2', '/GroupV2/GetAvailableThemes/'] as const
}

export function useGetGroupV2GetAvailableThemesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GroupV2.GetAvailableThemes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GetAvailableThemesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2.GetAvailableThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GetAvailableThemesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GroupV2.GetAvailableThemes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GetAvailableThemesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.GroupV2.GetAvailableThemes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2.GetAvailableThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2GetUserClanInviteSettingMTypeIndexKey(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
) {
  return ['GroupV2', '/GroupV2/GetUserClanInviteSetting/{mType}/', params] as const
}

export function useGetGroupV2GetUserClanInviteSettingMTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GetUserClanInviteSettingMTypeIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.GetUserClanInviteSetting(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GetUserClanInviteSettingMTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.GetUserClanInviteSetting>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GetUserClanInviteSettingMTypeIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2.GetUserClanInviteSetting>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.GetUserClanInviteSetting(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2RecommendedGroupTypeCreateDateRangeIndexKey() {
  return ['GroupV2', '/GroupV2/Recommended/{groupType}/{createDateRange}/', 'POST'] as const
}

export function usePostGroupV2RecommendedGroupTypeCreateDateRangeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Recommended>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Recommended>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2RecommendedGroupTypeCreateDateRangeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.GroupV2.Recommended>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.GroupV2.Recommended(params)(params2).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2SearchIndexKey() {
  return ['GroupV2', '/GroupV2/Search/', 'POST'] as const
}

export function usePostGroupV2SearchIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.GroupV2.Search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GroupV2.Search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GroupV2.Search.post>[0]
      options?: Parameters<typeof client.GroupV2.Search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2SearchIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GroupV2.Search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GroupV2.Search.post>[0]
        options?: Parameters<typeof client.GroupV2.Search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GroupV2.Search.post>[0]
            options?: Parameters<typeof client.GroupV2.Search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GroupV2.Search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2GroupIdIndexKey(params: Parameters<typeof client.GroupV2>[0]) {
  return ['GroupV2', '/GroupV2/{groupId}/', params] as const
}

export function useGetGroupV2GroupIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2NameGroupNameGroupTypeIndexKey(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
) {
  return ['GroupV2', '/GroupV2/Name/{groupName}/{groupType}/', params, params2] as const
}

export function useGetGroupV2NameGroupNameGroupTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2NameGroupNameGroupTypeIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2.Name(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2NameGroupNameGroupTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2.Name>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2.Name>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2NameGroupNameGroupTypeIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Name>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2.Name(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2NameV2IndexKey() {
  return ['GroupV2', '/GroupV2/NameV2/', 'POST'] as const
}

export function usePostGroupV2NameV2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GroupV2.NameV2.post>[0]
      options?: Parameters<typeof client.GroupV2.NameV2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2NameV2IndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GroupV2.NameV2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GroupV2.NameV2.post>[0]
        options?: Parameters<typeof client.GroupV2.NameV2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GroupV2.NameV2.post>[0]
            options?: Parameters<typeof client.GroupV2.NameV2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GroupV2.NameV2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2GroupIdOptionalConversationsIndexKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/OptionalConversations/', params] as const
}

export function useGetGroupV2GroupIdOptionalConversationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdOptionalConversationsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .GroupV2(params)
          .OptionalConversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdOptionalConversationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdOptionalConversationsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .GroupV2(params)
          .OptionalConversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2GroupIdEditIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Edit/', 'POST'] as const
}

export function usePostGroupV2GroupIdEditIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdEditIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.GroupV2>['Edit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.GroupV2(params).Edit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdEditClanBannerIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/EditClanBanner/', 'POST'] as const
}

export function usePostGroupV2GroupIdEditClanBannerIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdEditClanBannerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[0]
            options?: Parameters<ReturnType<typeof client.GroupV2>['EditClanBanner']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .EditClanBanner.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdEditFounderOptionsIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/EditFounderOptions/', 'POST'] as const
}

export function usePostGroupV2GroupIdEditFounderOptionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdEditFounderOptionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.GroupV2>['EditFounderOptions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .EditFounderOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdOptionalConversationsAddIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/OptionalConversations/Add/', 'POST'] as const
}

export function usePostGroupV2GroupIdOptionalConversationsAddIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdOptionalConversationsAddIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.GroupV2>['OptionalConversations']['Add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .OptionalConversations.Add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdOptionalConversationsEditConversationIdIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/OptionalConversations/Edit/{conversationId}/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdOptionalConversationsEditConversationIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.GroupV2>['OptionalConversations']['Edit']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .OptionalConversations.Edit(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2GroupIdMembersIndexKey(
  params: Parameters<typeof client.GroupV2>[0],
  options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GroupV2', '/GroupV2/{groupId}/Members/', params, keyArgs] as const
}

export function useGetGroupV2GroupIdMembersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdMembersIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).Members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdMembersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdMembersIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).Members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2GroupIdAdminsAndFounderIndexKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/AdminsAndFounder/', params] as const
}

export function useGetGroupV2GroupIdAdminsAndFounderIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdAdminsAndFounderIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).AdminsAndFounder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdAdminsAndFounderIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdAdminsAndFounderIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['AdminsAndFounder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).AdminsAndFounder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/SetMembershipType/{memberType}/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['SetMembershipType']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members(params2)(params3)
          .SetMembershipType(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Kick/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Kick']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members(params2)(params3)
          .Kick.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Ban/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Ban']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members(params2)(params3)
          .Ban.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Unban/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']>>['Unban']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members(params2)(params3)
          .Unban.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2GroupIdBannedIndexKey(params: Parameters<typeof client.GroupV2>[0]) {
  return ['GroupV2', '/GroupV2/{groupId}/Banned/', params] as const
}

export function useGetGroupV2GroupIdBannedIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['Banned']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdBannedIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).Banned.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdBannedIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['Banned']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdBannedIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Banned']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).Banned.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2GroupIdEditHistoryIndexKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/EditHistory/', params] as const
}

export function useGetGroupV2GroupIdEditHistoryIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['EditHistory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdEditHistoryIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).EditHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdEditHistoryIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['EditHistory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdEditHistoryIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['EditHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).EditHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Admin/AbdicateFoundership/{membershipType}/{founderIdNew}/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Admin']['AbdicateFoundership']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Admin.AbdicateFoundership(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2GroupIdMembersPendingIndexKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/Members/Pending/', params] as const
}

export function useGetGroupV2GroupIdMembersPendingIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdMembersPendingIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).Members.Pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdMembersPendingIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdMembersPendingIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Pending']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GroupV2(params).Members.Pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2GroupIdMembersInvitedIndividualsIndexKey(
  params: Parameters<typeof client.GroupV2>[0],
) {
  return ['GroupV2', '/GroupV2/{groupId}/Members/InvitedIndividuals/', params] as const
}

export function useGetGroupV2GroupIdMembersInvitedIndividualsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdMembersInvitedIndividualsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.InvitedIndividuals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2GroupIdMembersInvitedIndividualsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2GroupIdMembersInvitedIndividualsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.GroupV2>['Members']['InvitedIndividuals']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.InvitedIndividuals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersApproveAllIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/ApproveAll/', 'POST'] as const
}

export function usePostGroupV2GroupIdMembersApproveAllIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersApproveAllIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.GroupV2>['Members']['ApproveAll']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.ApproveAll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersDenyAllIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/DenyAll/', 'POST'] as const
}

export function usePostGroupV2GroupIdMembersDenyAllIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersDenyAllIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[0]
            options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyAll']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.DenyAll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersApproveListIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/ApproveList/', 'POST'] as const
}

export function usePostGroupV2GroupIdMembersApproveListIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersApproveListIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.GroupV2>['Members']['ApproveList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.ApproveList.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/Approve/{membershipType}/{membershipId}/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['Approve']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.GroupV2>['Members']['Approve']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.Approve(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersDenyListIndexKey() {
  return ['GroupV2', '/GroupV2/{groupId}/Members/DenyList/', 'POST'] as const
}

export function usePostGroupV2GroupIdMembersDenyListIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.GroupV2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupV2GroupIdMembersDenyListIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[0]
        options?: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.GroupV2>['Members']['DenyList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.DenyList.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexKey(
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

export function useGetGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.User(params)(params2)(params3)(params4).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User>>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.User(params)(params2)(params3)(params4).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexKey(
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

export function useGetGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.Recover(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.Recover>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.Recover(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexKey(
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

export function useGetGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.User.Potential(params)(params2)(params3)(params4).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client.GroupV2.User.Potential>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.GroupV2.User.Potential(params)(params2)(params3)(params4).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/IndividualInvite/{membershipType}/{membershipId}/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInvite']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.IndividualInvite(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexKey() {
  return [
    'GroupV2',
    '/GroupV2/{groupId}/Members/IndividualInviteCancel/{membershipType}/{membershipId}/',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.GroupV2>[0],
  params2: Parameters<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.GroupV2>['Members']['IndividualInviteCancel']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .GroupV2(params)
          .Members.IndividualInviteCancel(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTokensPartnerForceDropsRepairIndexKey() {
  return ['Tokens', '/Tokens/Partner/ForceDropsRepair/', 'POST'] as const
}

export function usePostTokensPartnerForceDropsRepairIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[0]
      options?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTokensPartnerForceDropsRepairIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Tokens.Partner.ForceDropsRepair.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[0]
        options?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[0]
            options?: Parameters<typeof client.Tokens.Partner.ForceDropsRepair.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Tokens.Partner.ForceDropsRepair.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTokensPartnerClaimOfferIndexKey() {
  return ['Tokens', '/Tokens/Partner/ClaimOffer/', 'POST'] as const
}

export function usePostTokensPartnerClaimOfferIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[0]
      options?: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTokensPartnerClaimOfferIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Tokens.Partner.ClaimOffer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[0]
        options?: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[0]
            options?: Parameters<typeof client.Tokens.Partner.ClaimOffer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Tokens.Partner.ClaimOffer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexKey() {
  return [
    'Tokens',
    '/Tokens/Partner/ApplyMissingOffers/{partnerApplicationId}/{targetBnetMembershipId}/',
    'POST',
  ] as const
}

export function usePostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Partner.ApplyMissingOffers>[0],
  params2: Parameters<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Tokens.Partner.ApplyMissingOffers>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.Tokens.Partner.ApplyMissingOffers(params)(
          params2,
        ).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexKey(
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

export function useGetTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Tokens.Partner.History(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipIdIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Tokens.Partner.History>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Tokens.Partner.History(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexKey(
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

export function useGetTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tokens.Partner.History(params)
          .Application(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationIdIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Partner.History>['Application']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tokens.Partner.History(params)
          .Application(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensRewardsGetRewardsForUserMembershipIdIndexKey(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
) {
  return ['Tokens', '/Tokens/Rewards/GetRewardsForUser/{membershipId}/', params] as const
}

export function useGetTokensRewardsGetRewardsForUserMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensRewardsGetRewardsForUserMembershipIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Tokens.Rewards.GetRewardsForUser(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensRewardsGetRewardsForUserMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Tokens.Rewards.GetRewardsForUser>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensRewardsGetRewardsForUserMembershipIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForUser>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Tokens.Rewards.GetRewardsForUser(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexKey(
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

export function useGetTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Tokens.Rewards.GetRewardsForPlatformUser(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipTypeIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Tokens.Rewards.GetRewardsForPlatformUser>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Tokens.Rewards.GetRewardsForPlatformUser(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTokensRewardsBungieRewardsIndexKey() {
  return ['Tokens', '/Tokens/Rewards/BungieRewards/'] as const
}

export function useGetTokensRewardsBungieRewardsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Tokens.Rewards.BungieRewards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensRewardsBungieRewardsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tokens.Rewards.BungieRewards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTokensRewardsBungieRewardsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Tokens.Rewards.BungieRewards.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTokensRewardsBungieRewardsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Tokens.Rewards.BungieRewards.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Tokens.Rewards.BungieRewards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2ManifestIndexKey() {
  return ['Destiny2', '/Destiny2/Manifest/'] as const
}

export function useGetDestiny2ManifestIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Manifest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ManifestIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Manifest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2ManifestIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Manifest.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ManifestIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Destiny2.Manifest.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Manifest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2ManifestEntityTypeHashIdentifierIndexKey(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
) {
  return ['Destiny2', '/Destiny2/Manifest/{entityType}/{hashIdentifier}/', params, params2] as const
}

export function useGetDestiny2ManifestEntityTypeHashIdentifierIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ManifestEntityTypeHashIdentifierIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Manifest(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2ManifestEntityTypeHashIdentifierIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Manifest>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2.Manifest>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ManifestEntityTypeHashIdentifierIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Manifest>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Manifest(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexKey() {
  return [
    'Destiny2',
    '/Destiny2/SearchDestinyPlayerByBungieName/{membershipType}/',
    'POST',
  ] as const
}

export function usePostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.SearchDestinyPlayerByBungieName>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Destiny2.SearchDestinyPlayerByBungieName>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.SearchDestinyPlayerByBungieName(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexKey(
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

export function useGetDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .LinkedProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['LinkedProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .LinkedProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileDestinyMembershipIdIndexKey(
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

export function useGetDestiny2MembershipTypeProfileDestinyMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdIndexKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2(params).Profile(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileDestinyMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2>[0],
  params2: Parameters<ReturnType<typeof client.Destiny2>['Profile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdIndexKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2(params).Profile(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexKey(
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

export function useGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2ClanGroupIdWeeklyRewardStateIndexKey(
  params: Parameters<typeof client.Destiny2.Clan>[0],
) {
  return ['Destiny2', '/Destiny2/Clan/{groupId}/WeeklyRewardState/', params] as const
}

export function useGetDestiny2ClanGroupIdWeeklyRewardStateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Clan>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ClanGroupIdWeeklyRewardStateIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Clan(params).WeeklyRewardState.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2ClanGroupIdWeeklyRewardStateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Clan>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ClanGroupIdWeeklyRewardStateIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Clan>['WeeklyRewardState']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Clan(params).WeeklyRewardState.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2ClanClanBannerDictionaryIndexKey() {
  return ['Destiny2', '/Destiny2/Clan/ClanBannerDictionary/'] as const
}

export function useGetDestiny2ClanClanBannerDictionaryIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Clan.ClanBannerDictionary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ClanClanBannerDictionaryIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Clan.ClanBannerDictionary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2ClanClanBannerDictionaryIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Clan.ClanBannerDictionary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ClanClanBannerDictionaryIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Clan.ClanBannerDictionary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Clan.ClanBannerDictionary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexKey(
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

export function useGetDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Item(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Item']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Item(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexKey(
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

export function useGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Vendors']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
            >['Vendors']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .Vendors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
      >['Vendors']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
            >['Vendors']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .Vendors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexKey(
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

export function useGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['Vendors']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .Vendors(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Vendors']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['Vendors']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .Vendors(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2VendorsIndexKey(
  options?: Parameters<typeof client.Destiny2.Vendors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Destiny2', '/Destiny2/Vendors/', keyArgs] as const
}

export function useGetDestiny2VendorsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Vendors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2VendorsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Vendors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2VendorsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Vendors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2VendorsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Destiny2.Vendors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Vendors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexKey(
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

export function useGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Collectibles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['Collectibles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .Collectibles(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
        >['Collectibles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.Destiny2>['Profile']>['Character']
              >['Collectibles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Profile(params2)
          .Character(params3)
          .Collectibles(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsTransferItemIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/TransferItem/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsTransferItemIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsTransferItemIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.TransferItem.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.TransferItem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.TransferItem.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsPullFromPostmasterIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/PullFromPostmaster/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsPullFromPostmasterIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsPullFromPostmasterIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.PullFromPostmaster.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.PullFromPostmaster.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsEquipItemIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/EquipItem/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsEquipItemIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsEquipItemIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItem.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItem.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.EquipItem.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsEquipItemsIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/EquipItems/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsEquipItemsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsEquipItemsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.EquipItems.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.EquipItems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.EquipItems.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsLoadoutsEquipLoadoutIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/EquipLoadout/', 'POST'] as const
}

export function usePostDestiny2ActionsLoadoutsEquipLoadoutIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsLoadoutsEquipLoadoutIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Loadouts.EquipLoadout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Loadouts.EquipLoadout.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsLoadoutsSnapshotLoadoutIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/SnapshotLoadout/', 'POST'] as const
}

export function usePostDestiny2ActionsLoadoutsSnapshotLoadoutIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsLoadoutsSnapshotLoadoutIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Loadouts.SnapshotLoadout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Loadouts.SnapshotLoadout.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/', 'POST'] as const
}

export function usePostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post>[0]
        options?: Parameters<
          typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post
            >[0]
            options?: Parameters<
              typeof client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.Destiny2.Actions.Loadouts.UpdateLoadoutIdentifiers.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsLoadoutsClearLoadoutIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Loadouts/ClearLoadout/', 'POST'] as const
}

export function usePostDestiny2ActionsLoadoutsClearLoadoutIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsLoadoutsClearLoadoutIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Loadouts.ClearLoadout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Loadouts.ClearLoadout.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsSetLockStateIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/SetLockState/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsSetLockStateIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsSetLockStateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetLockState.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.SetLockState.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.SetLockState.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsSetTrackedStateIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/SetTrackedState/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsSetTrackedStateIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsSetTrackedStateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.SetTrackedState.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.SetTrackedState.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.SetTrackedState.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsInsertSocketPlugIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/InsertSocketPlug/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsInsertSocketPlugIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsInsertSocketPlugIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlug.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.InsertSocketPlug.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2ActionsItemsInsertSocketPlugFreeIndexKey() {
  return ['Destiny2', '/Destiny2/Actions/Items/InsertSocketPlugFree/', 'POST'] as const
}

export function usePostDestiny2ActionsItemsInsertSocketPlugFreeIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[0]
      options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2ActionsItemsInsertSocketPlugFreeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[0]
        options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[0]
            options?: Parameters<typeof client.Destiny2.Actions.Items.InsertSocketPlugFree.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Actions.Items.InsertSocketPlugFree.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDestiny2StatsPostGameCarnageReportActivityIdIndexKey(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
) {
  return ['Destiny2', '/Destiny2/Stats/PostGameCarnageReport/{activityId}/', params] as const
}

export function useGetDestiny2StatsPostGameCarnageReportActivityIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsPostGameCarnageReportActivityIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.PostGameCarnageReport(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2StatsPostGameCarnageReportActivityIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsPostGameCarnageReportActivityIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.PostGameCarnageReport(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDestiny2StatsPostGameCarnageReportActivityIdReportIndexKey() {
  return ['Destiny2', '/Destiny2/Stats/PostGameCarnageReport/{activityId}/Report/', 'POST'] as const
}

export function usePostDestiny2StatsPostGameCarnageReportActivityIdReportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.PostGameCarnageReport>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2StatsPostGameCarnageReportActivityIdReportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.Destiny2.Stats.PostGameCarnageReport>['Report']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Stats.PostGameCarnageReport(
          params,
        ).Report.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDestiny2StatsDefinitionIndexKey() {
  return ['Destiny2', '/Destiny2/Stats/Definition/'] as const
}

export function useGetDestiny2StatsDefinitionIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Stats.Definition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsDefinitionIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Stats.Definition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2StatsDefinitionIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Stats.Definition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsDefinitionIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Stats.Definition.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Stats.Definition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2StatsLeaderboardsClansGroupIdIndexKey(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Destiny2', '/Destiny2/Stats/Leaderboards/Clans/{groupId}/', params, keyArgs] as const
}

export function useGetDestiny2StatsLeaderboardsClansGroupIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsLeaderboardsClansGroupIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.Leaderboards.Clans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2StatsLeaderboardsClansGroupIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.Leaderboards.Clans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsLeaderboardsClansGroupIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards.Clans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.Leaderboards.Clans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2StatsAggregateClanStatsGroupIdIndexKey(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Destiny2', '/Destiny2/Stats/AggregateClanStats/{groupId}/', params, keyArgs] as const
}

export function useGetDestiny2StatsAggregateClanStatsGroupIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsAggregateClanStatsGroupIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.AggregateClanStats(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2StatsAggregateClanStatsGroupIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Stats.AggregateClanStats>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsAggregateClanStatsGroupIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Stats.AggregateClanStats>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.AggregateClanStats(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexKey(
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

export function useGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexKey(
            params,
            params2,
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
              ReturnType<typeof client.Destiny2>['Account']
            >['Stats']['Leaderboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Stats.Leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['Leaderboards']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexKey(
            params,
            params2,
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
              ReturnType<typeof client.Destiny2>['Account']
            >['Stats']['Leaderboards']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Stats.Leaderboards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexKey(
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

export function useGetDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.Leaderboards(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Stats.Leaderboards>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Stats.Leaderboards(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2ArmorySearchTypeSearchTermIndexKey(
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

export function useGetDestiny2ArmorySearchTypeSearchTermIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ArmorySearchTypeSearchTermIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Armory.Search(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2ArmorySearchTypeSearchTermIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2ArmorySearchTypeSearchTermIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Destiny2.Armory.Search>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Destiny2.Armory.Search(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexKey(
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

export function useGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexKey(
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

export function useGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexKey(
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

export function useGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['Activities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['Activities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.Activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['Activities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['Activities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.Activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexKey(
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

export function useGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['UniqueWeapons']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['UniqueWeapons']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.UniqueWeapons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['UniqueWeapons']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['UniqueWeapons']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.UniqueWeapons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexKey(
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

export function useGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['AggregateActivityStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['AggregateActivityStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.AggregateActivityStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
      >['Stats']['AggregateActivityStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.Destiny2>['Account']>['Character']
            >['Stats']['AggregateActivityStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .Destiny2(params)
          .Account(params2)
          .Character(params3)
          .Stats.AggregateActivityStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MilestonesMilestoneHashContentIndexKey(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
) {
  return ['Destiny2', '/Destiny2/Milestones/{milestoneHash}/Content/', params] as const
}

export function useGetDestiny2MilestonesMilestoneHashContentIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MilestonesMilestoneHashContentIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Milestones(params).Content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MilestonesMilestoneHashContentIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Milestones>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MilestonesMilestoneHashContentIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Milestones>['Content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Milestones(params).Content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDestiny2MilestonesIndexKey() {
  return ['Destiny2', '/Destiny2/Milestones/'] as const
}

export function useGetDestiny2MilestonesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Milestones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MilestonesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Milestones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2MilestonesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Destiny2.Milestones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2MilestonesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Destiny2.Milestones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Milestones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDestiny2AwaInitializeIndexKey() {
  return ['Destiny2', '/Destiny2/Awa/Initialize/', 'POST'] as const
}

export function usePostDestiny2AwaInitializeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Awa.Initialize.post>[0]
      options?: Parameters<typeof client.Destiny2.Awa.Initialize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2AwaInitializeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Awa.Initialize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Awa.Initialize.post>[0]
        options?: Parameters<typeof client.Destiny2.Awa.Initialize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Awa.Initialize.post>[0]
            options?: Parameters<typeof client.Destiny2.Awa.Initialize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Awa.Initialize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDestiny2AwaAwaProvideAuthorizationResultIndexKey() {
  return ['Destiny2', '/Destiny2/Awa/AwaProvideAuthorizationResult/', 'POST'] as const
}

export function usePostDestiny2AwaAwaProvideAuthorizationResultIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[0]
      options?: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestiny2AwaAwaProvideAuthorizationResultIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[0]
        options?: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[0]
            options?: Parameters<typeof client.Destiny2.Awa.AwaProvideAuthorizationResult.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Destiny2.Awa.AwaProvideAuthorizationResult.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDestiny2AwaGetActionTokenCorrelationIdIndexKey(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
) {
  return ['Destiny2', '/Destiny2/Awa/GetActionToken/{correlationId}/', params] as const
}

export function useGetDestiny2AwaGetActionTokenCorrelationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2AwaGetActionTokenCorrelationIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Awa.GetActionToken(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestiny2AwaGetActionTokenCorrelationIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Destiny2.Awa.GetActionToken>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestiny2AwaGetActionTokenCorrelationIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Destiny2.Awa.GetActionToken>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Destiny2.Awa.GetActionToken(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommunityContentGetSortMediaFilterPageIndexKey(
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

export function useGetCommunityContentGetSortMediaFilterPageIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunityContentGetSortMediaFilterPageIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.CommunityContent.Get(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommunityContentGetSortMediaFilterPageIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommunityContentGetSortMediaFilterPageIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.CommunityContent.Get>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.CommunityContent.Get(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendingCategoriesIndexKey() {
  return ['Trending', '/Trending/Categories/'] as const
}

export function useGetTrendingCategoriesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Trending.Categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Trending.Categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Trending.Categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendingCategoriesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Trending.Categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trending.Categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendingCategoriesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Trending.Categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Trending.Categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Trending.Categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendingCategoriesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Trending.Categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trending.Categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendingCategoriesCategoryIdPageNumberIndexKey(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
) {
  return ['Trending', '/Trending/Categories/{categoryId}/{pageNumber}/', params, params2] as const
}

export function useGetTrendingCategoriesCategoryIdPageNumberIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendingCategoriesCategoryIdPageNumberIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trending.Categories(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendingCategoriesCategoryIdPageNumberIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Categories>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Categories>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendingCategoriesCategoryIdPageNumberIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Categories>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trending.Categories(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrendingDetailsTrendingEntryTypeIdentifierIndexKey(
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

export function useGetTrendingDetailsTrendingEntryTypeIdentifierIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Details>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Details>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendingDetailsTrendingEntryTypeIdentifierIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trending.Details(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrendingDetailsTrendingEntryTypeIdentifierIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Trending.Details>[0],
  params2: Parameters<ReturnType<typeof client.Trending.Details>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrendingDetailsTrendingEntryTypeIdentifierIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Trending.Details>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Trending.Details(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFireteamClanGroupIdActiveCountIndexKey(
  params: Parameters<typeof client.Fireteam.Clan>[0],
) {
  return ['Fireteam', '/Fireteam/Clan/{groupId}/ActiveCount/', params] as const
}

export function useGetFireteamClanGroupIdActiveCountIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdActiveCountIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params).ActiveCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFireteamClanGroupIdActiveCountIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdActiveCountIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Fireteam.Clan>['ActiveCount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params).ActiveCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexKey(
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

export function useGetFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
            params7,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params)
          .Available(params2)(params3)(params4)(params5)(params6)(params7)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
            params6,
            params7,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params)
          .Available(params2)(params3)(params4)(params5)(params6)(params7)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexKey(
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

export function useGetFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Fireteam.Search.Available(params)(params2)(params3)(params4)(params5).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndex<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Search.Available>>>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Fireteam.Search.Available(params)(params2)(params3)(params4)(params5).get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFireteamClanGroupIdMyPlatformIncludeClosedPageIndexKey(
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

export function useGetFireteamClanGroupIdMyPlatformIncludeClosedPageIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdMyPlatformIncludeClosedPageIndexKey(
            params,
            params2,
            params3,
            params4,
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
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params)
          .My(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFireteamClanGroupIdMyPlatformIncludeClosedPageIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdMyPlatformIncludeClosedPageIndexKey(
            params,
            params2,
            params3,
            params4,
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
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['My']>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params)
          .My(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFireteamClanGroupIdSummaryFireteamIdIndexKey(
  params: Parameters<typeof client.Fireteam.Clan>[0],
  params2: Parameters<ReturnType<typeof client.Fireteam.Clan>['Summary']>[0],
) {
  return ['Fireteam', '/Fireteam/Clan/{groupId}/Summary/{fireteamId}/', params, params2] as const
}

export function useGetFireteamClanGroupIdSummaryFireteamIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdSummaryFireteamIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params)
          .Summary(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFireteamClanGroupIdSummaryFireteamIdIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFireteamClanGroupIdSummaryFireteamIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Fireteam.Clan>['Summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Fireteam.Clan(params)
          .Summary(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSocialFriendsIndexKey() {
  return ['Social', '/Social/Friends/'] as const
}

export function useGetSocialFriendsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Social.Friends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSocialFriendsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Social.Friends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSocialFriendsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Social.Friends.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSocialFriendsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Social.Friends.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Social.Friends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSocialFriendsRequestsIndexKey() {
  return ['Social', '/Social/Friends/Requests/'] as const
}

export function useGetSocialFriendsRequestsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Social.Friends.Requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSocialFriendsRequestsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Social.Friends.Requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSocialFriendsRequestsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Social.Friends.Requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSocialFriendsRequestsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.Social.Friends.Requests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Social.Friends.Requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSocialFriendsAddMembershipIdIndexKey() {
  return ['Social', '/Social/Friends/Add/{membershipId}/', 'POST'] as const
}

export function usePostSocialFriendsAddMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.Friends.Add>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSocialFriendsAddMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Add>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Social.Friends.Add>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Social.Friends.Add(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSocialFriendsRequestsAcceptMembershipIdIndexKey() {
  return ['Social', '/Social/Friends/Requests/Accept/{membershipId}/', 'POST'] as const
}

export function usePostSocialFriendsRequestsAcceptMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.Friends.Requests.Accept>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSocialFriendsRequestsAcceptMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Accept>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.Social.Friends.Requests.Accept>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.Social.Friends.Requests.Accept(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSocialFriendsRequestsDeclineMembershipIdIndexKey() {
  return ['Social', '/Social/Friends/Requests/Decline/{membershipId}/', 'POST'] as const
}

export function usePostSocialFriendsRequestsDeclineMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.Friends.Requests.Decline>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSocialFriendsRequestsDeclineMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Decline>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.Social.Friends.Requests.Decline>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.Social.Friends.Requests.Decline(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSocialFriendsRemoveMembershipIdIndexKey() {
  return ['Social', '/Social/Friends/Remove/{membershipId}/', 'POST'] as const
}

export function usePostSocialFriendsRemoveMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.Friends.Remove>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSocialFriendsRemoveMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Remove>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[0]
            options?: Parameters<ReturnType<typeof client.Social.Friends.Remove>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Social.Friends.Remove(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSocialFriendsRequestsRemoveMembershipIdIndexKey() {
  return ['Social', '/Social/Friends/Requests/Remove/{membershipId}/', 'POST'] as const
}

export function usePostSocialFriendsRequestsRemoveMembershipIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Social.Friends.Requests.Remove>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSocialFriendsRequestsRemoveMembershipIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[0]
        options?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.Social.Friends.Requests.Remove>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.Social.Friends.Requests.Remove>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.Social.Friends.Requests.Remove(params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSocialPlatformFriendsFriendPlatformPageIndexKey(
  params: Parameters<typeof client.Social.PlatformFriends>[0],
  params2: Parameters<ReturnType<typeof client.Social.PlatformFriends>>[0],
) {
  return ['Social', '/Social/PlatformFriends/{friendPlatform}/{page}/', params, params2] as const
}

export function useGetSocialPlatformFriendsFriendPlatformPageIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSocialPlatformFriendsFriendPlatformPageIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Social.PlatformFriends(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSocialPlatformFriendsFriendPlatformPageIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSocialPlatformFriendsFriendPlatformPageIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Social.PlatformFriends>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.Social.PlatformFriends(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetAvailableLocalesIndexKey() {
  return ['GetAvailableLocales', '/GetAvailableLocales/'] as const
}

export function useGetGetAvailableLocalesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GetAvailableLocales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetAvailableLocalesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GetAvailableLocales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetAvailableLocalesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GetAvailableLocales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetAvailableLocalesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.GetAvailableLocales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GetAvailableLocales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsIndexKey() {
  return ['Settings', '/Settings/'] as const
}

export function useGetSettingsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserSystemOverridesIndexKey() {
  return ['UserSystemOverrides', '/UserSystemOverrides/'] as const
}

export function useGetUserSystemOverridesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.UserSystemOverrides.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSystemOverridesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.UserSystemOverrides.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserSystemOverridesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.UserSystemOverrides.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserSystemOverridesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.UserSystemOverrides.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.UserSystemOverrides.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGlobalAlertsIndexKey(
  options?: Parameters<typeof client.GlobalAlerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GlobalAlerts', '/GlobalAlerts/', keyArgs] as const
}

export function useGetGlobalAlertsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.GlobalAlerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GlobalAlerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalAlertsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GlobalAlerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalAlertsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.GlobalAlerts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.GlobalAlerts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalAlertsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.GlobalAlerts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.GlobalAlerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
