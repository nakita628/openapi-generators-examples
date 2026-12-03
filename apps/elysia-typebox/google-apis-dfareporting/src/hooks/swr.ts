import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getReportsKey() {
  return ['reports'] as const
}

export function getUserprofilesKey() {
  return ['userprofiles'] as const
}

export function getGetReportsReportIdFilesFileIdKey(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
) {
  return ['reports', '/reports/{reportId}/files/{fileId}', params, params2] as const
}

export function useGetReportsReportIdFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports(params).files(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsReportIdFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsReportIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports(params).files(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesKey() {
  return ['userprofiles', '/userprofiles'] as const
}

export function useGetUserprofiles<
  TError = Exclude<Awaited<ReturnType<typeof client.userprofiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.userprofiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserprofilesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofiles<
  TError = Exclude<Awaited<ReturnType<typeof client.userprofiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.userprofiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserprofilesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdKey(params: Parameters<typeof client.userprofiles>[0]) {
  return ['userprofiles', '/userprofiles/{profileId}', params] as const
}

export function useGetUserprofilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountActiveAdSummaries/{summaryAccountId}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountActiveAdSummaries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountActiveAdSummaries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountPermissionGroupsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/accountPermissionGroups', params] as const
}

export function useGetUserprofilesProfileIdAccountPermissionGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissionGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountPermissionGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissionGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountPermissionGroupsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissionGroups/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdAccountPermissionGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissionGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountPermissionGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissionGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountPermissionsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/accountPermissions', params] as const
}

export function useGetUserprofilesProfileIdAccountPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountPermissionsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissions/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdAccountPermissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountPermissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountPermissionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountPermissions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountUserProfilesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountUserProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountUserProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdAccountUserProfilesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'PUT'] as const
}

export function usePutUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdAccountUserProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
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
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdAccountUserProfilesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'POST'] as const
}

export function usePostUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdAccountUserProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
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
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdAccountUserProfilesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdAccountUserProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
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
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountUserProfilesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountUserProfiles/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdAccountUserProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountUserProfilesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountUserProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountUserProfilesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accountUserProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/accounts', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdAccountsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accounts', 'PUT'] as const
}

export function usePutUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .accounts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdAccountsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accounts', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .accounts.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAccountsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/accounts/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAccountsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .accounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/ads', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).ads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).ads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdAdsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'PUT'] as const
}

export function usePutUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdAdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).ads.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdAdsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'POST'] as const
}

export function usePostUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdAdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).ads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdAdsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdAdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).ads.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/ads/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdAdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).ads(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).ads(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdvertiserGroupsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdAdvertiserGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'PUT'] as const
}

export function usePutUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdAdvertiserGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserGroups']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdAdvertiserGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'POST'] as const
}

export function usePostUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdAdvertiserGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdAdvertiserGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdAdvertiserGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdvertiserGroupsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserGroups/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdAdvertiserGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdvertiserGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdAdvertiserGroupsIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdAdvertiserGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdAdvertiserGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserGroups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdvertiserLandingPagesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserLandingPages',
    params,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserLandingPagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserLandingPagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdAdvertiserLandingPagesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'PUT'] as const
}

export function usePutUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdAdvertiserLandingPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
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
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdAdvertiserLandingPagesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'POST'] as const
}

export function usePostUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdAdvertiserLandingPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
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
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdAdvertiserLandingPagesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdAdvertiserLandingPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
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
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdvertiserLandingPagesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserLandingPages/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdAdvertiserLandingPagesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserLandingPagesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdvertiserLandingPagesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertiserLandingPagesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertiserLandingPages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdvertisersKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertisersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).advertisers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertisersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).advertisers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdAdvertisersKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'PUT'] as const
}

export function usePutUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdAdvertisersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertisers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdAdvertisersKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'POST'] as const
}

export function usePostUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdAdvertisersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertisers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdAdvertisersKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdAdvertisersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .advertisers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdAdvertisersIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdAdvertisersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertisersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertisers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdAdvertisersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdAdvertisersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .advertisers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdBrowsersKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/browsers', params] as const
}

export function useGetUserprofilesProfileIdBrowsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdBrowsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).browsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdBrowsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdBrowsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).browsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCampaignsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdCampaignsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'PUT'] as const
}

export function usePutUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCampaignsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'POST'] as const
}

export function usePostUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdCampaignsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['campaigns']
    >['campaignCreativeAssociations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['campaigns']
      >['campaignCreativeAssociations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsKey(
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
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns(params2)
          .campaignCreativeAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['campaigns']
      >['campaignCreativeAssociations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsKey(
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
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns(params2)
          .campaignCreativeAssociations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
    'POST',
  ] as const
}

export function usePostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['campaigns']
          >['campaignCreativeAssociations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['campaigns']
          >['campaignCreativeAssociations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['campaigns']
          >['campaignCreativeAssociations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['campaigns']
          >['campaignCreativeAssociations']['post']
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
                ReturnType<typeof client.userprofiles>['campaigns']
              >['campaignCreativeAssociations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.userprofiles>['campaigns']
              >['campaignCreativeAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns(params2)
          .campaignCreativeAssociations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCampaignsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCampaignsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCampaignsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCampaignsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .campaigns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdChangeLogsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/changeLogs', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdChangeLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdChangeLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).changeLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdChangeLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdChangeLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).changeLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdChangeLogsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/changeLogs/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdChangeLogsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdChangeLogsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .changeLogs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdChangeLogsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdChangeLogsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .changeLogs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCitiesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/cities', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdCities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).cities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).cities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdConnectionTypesKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/connectionTypes', params] as const
}

export function useGetUserprofilesProfileIdConnectionTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdConnectionTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).connectionTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdConnectionTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdConnectionTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).connectionTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdConnectionTypesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/connectionTypes/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdConnectionTypesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdConnectionTypesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .connectionTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdConnectionTypesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdConnectionTypesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .connectionTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdContentCategoriesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdContentCategoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdContentCategoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdContentCategoriesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'PUT'] as const
}

export function usePutUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdContentCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdContentCategoriesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'POST'] as const
}

export function usePostUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdContentCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdContentCategoriesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdContentCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[1]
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
              ReturnType<typeof client.userprofiles>['contentCategories']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdContentCategoriesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/contentCategories/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdContentCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdContentCategoriesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdContentCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdContentCategoriesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdContentCategoriesIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdContentCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdContentCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .contentCategories(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdConversionsBatchinsertKey() {
  return ['userprofiles', '/userprofiles/{profileId}/conversions/batchinsert', 'POST'] as const
}

export function usePostUserprofilesProfileIdConversionsBatchinsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdConversionsBatchinsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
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
              ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .conversions.batchinsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdConversionsBatchupdateKey() {
  return ['userprofiles', '/userprofiles/{profileId}/conversions/batchupdate', 'POST'] as const
}

export function usePostUserprofilesProfileIdConversionsBatchupdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdConversionsBatchupdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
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
              ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .conversions.batchupdate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCountriesKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/countries', params] as const
}

export function useGetUserprofilesProfileIdCountries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCountriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCountries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCountriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCountriesDartIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/countries/{dartId}', params, params2] as const
}

export function useGetUserprofilesProfileIdCountriesDartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCountriesDartIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .countries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCountriesDartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCountriesDartIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .countries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeAssets/{advertiserId}/creativeAssets',
    'POST',
  ] as const
}

export function usePostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeAssets']
        >['creativeAssets']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeAssets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeAssets']
            >['creativeAssets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeAssets']
          >['creativeAssets']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeAssets']
          >['creativeAssets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeAssets']
            >['creativeAssets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeAssets']
          >['creativeAssets']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeAssets']
          >['creativeAssets']['post']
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
                ReturnType<typeof client.userprofiles>['creativeAssets']
              >['creativeAssets']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeAssets']
              >['creativeAssets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeAssets(params2)
          .creativeAssets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativeFieldsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).creativeFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).creativeFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdCreativeFieldsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'PUT'] as const
}

export function usePutUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdCreativeFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCreativeFieldsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'POST'] as const
}

export function usePostUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdCreativeFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['creativeFields']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdCreativeFieldsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdCreativeFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['creativeFields']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['creativeFields']
    >['creativeFieldValues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['creativeFields']
      >['creativeFieldValues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey(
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
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['creativeFields']
      >['creativeFieldValues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey(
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
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'PUT',
  ] as const
}

export function usePutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['put']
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
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'POST',
  ] as const
}

export function usePostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['post']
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
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'PATCH',
  ] as const
}

export function usePatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['patch']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['patch']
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
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['patch']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdKey(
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
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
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
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdKey(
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
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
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
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
    'DELETE',
  ] as const
}

export function useDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
            >['delete']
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
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
            >['delete']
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
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']
          >['delete']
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
                  ReturnType<typeof client.userprofiles>['creativeFields']
                >['creativeFieldValues']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['creativeFields']
                >['creativeFieldValues']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .creativeFieldValues(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativeFieldsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdCreativeFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativeFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeFieldsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdCreativeFieldsIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdCreativeFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdCreativeFieldsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeFields(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativeGroupsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).creativeGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).creativeGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdCreativeGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'PUT'] as const
}

export function usePutUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdCreativeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeGroups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCreativeGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'POST'] as const
}

export function usePostUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdCreativeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['creativeGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdCreativeGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdCreativeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['creativeGroups']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeGroups.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativeGroupsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdCreativeGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativeGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativeGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creativeGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creatives', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).creatives.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdCreativesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'PUT'] as const
}

export function usePutUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdCreativesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creatives.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCreativesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'POST'] as const
}

export function usePostUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdCreativesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creatives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdCreativesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdCreativesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .creatives.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdCreativesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/creatives/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdCreativesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creatives(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdCreativesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdCreativesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .creatives(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdCustomEventsBatchinsertKey() {
  return ['userprofiles', '/userprofiles/{profileId}/customEvents/batchinsert', 'POST'] as const
}

export function usePostUserprofilesProfileIdCustomEventsBatchinsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdCustomEventsBatchinsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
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
              ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .customEvents.batchinsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdDimensionvaluesQueryKey() {
  return ['userprofiles', '/userprofiles/{profileId}/dimensionvalues/query', 'POST'] as const
}

export function usePostUserprofilesProfileIdDimensionvaluesQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdDimensionvaluesQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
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
              ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .dimensionvalues.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdDirectorySitesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/directorySites', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdDirectorySites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdDirectorySitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).directorySites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdDirectorySites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdDirectorySitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).directorySites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdDirectorySitesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/directorySites', 'POST'] as const
}

export function usePostUserprofilesProfileIdDirectorySites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdDirectorySitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['directorySites']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .directorySites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdDirectorySitesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/directorySites/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdDirectorySitesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdDirectorySitesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .directorySites(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdDirectorySitesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdDirectorySitesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .directorySites(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdDynamicTargetingKeysKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/dynamicTargetingKeys',
    params,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdDynamicTargetingKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdDynamicTargetingKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .dynamicTargetingKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdDynamicTargetingKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdDynamicTargetingKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .dynamicTargetingKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdDynamicTargetingKeysKey() {
  return ['userprofiles', '/userprofiles/{profileId}/dynamicTargetingKeys', 'POST'] as const
}

export function usePostUserprofilesProfileIdDynamicTargetingKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdDynamicTargetingKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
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
              ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .dynamicTargetingKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/dynamicTargetingKeys/{objectId}',
    'DELETE',
  ] as const
}

export function useDeleteUserprofilesProfileIdDynamicTargetingKeysObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .dynamicTargetingKeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdEventTagsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdEventTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).eventTags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdEventTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).eventTags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdEventTagsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'PUT'] as const
}

export function usePutUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdEventTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .eventTags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdEventTagsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'POST'] as const
}

export function usePostUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdEventTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .eventTags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdEventTagsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdEventTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .eventTags.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdEventTagsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdEventTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdEventTagsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .eventTags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdEventTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdEventTagsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .eventTags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdEventTagsIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdEventTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdEventTagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .eventTags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFilesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/files', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFloodlightActivitiesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities',
    params,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdFloodlightActivitiesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'PUT'] as const
}

export function usePutUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdFloodlightActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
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
              ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdFloodlightActivitiesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'POST'] as const
}

export function usePostUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdFloodlightActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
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
              ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdFloodlightActivitiesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdFloodlightActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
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
              ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities/generatetag',
    'POST',
  ] as const
}

export function usePostUserprofilesProfileIdFloodlightActivitiesGeneratetag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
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
              ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities.generatetag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFloodlightActivitiesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdFloodlightActivitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivitiesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFloodlightActivitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivitiesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdFloodlightActivitiesIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdFloodlightActivitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdFloodlightActivitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivities(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFloodlightActivityGroupsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivityGroups',
    params,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivityGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivityGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdFloodlightActivityGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'PUT'] as const
}

export function usePutUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdFloodlightActivityGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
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
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdFloodlightActivityGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'POST'] as const
}

export function usePostUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdFloodlightActivityGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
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
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdFloodlightActivityGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdFloodlightActivityGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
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
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFloodlightActivityGroupsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivityGroups/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdFloodlightActivityGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivityGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFloodlightActivityGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightActivityGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightActivityGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFloodlightConfigurationsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightConfigurations',
    params,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightConfigurationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightConfigurationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdFloodlightConfigurationsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightConfigurations', 'PUT'] as const
}

export function usePutUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdFloodlightConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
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
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightConfigurations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdFloodlightConfigurationsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightConfigurations', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdFloodlightConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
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
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightConfigurations.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdFloodlightConfigurationsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightConfigurations/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdFloodlightConfigurationsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightConfigurationsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightConfigurations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdFloodlightConfigurationsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdFloodlightConfigurationsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .floodlightConfigurations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdLanguagesKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/languages', params] as const
}

export function useGetUserprofilesProfileIdLanguages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdLanguagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdLanguages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdLanguagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdMetrosKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/metros', params] as const
}

export function useGetUserprofilesProfileIdMetros<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMetrosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).metros.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdMetros<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMetrosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).metros.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdMobileAppsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/mobileApps', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdMobileApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).mobileApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdMobileApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).mobileApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdMobileAppsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileApps/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdMobileAppsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileAppsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .mobileApps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdMobileAppsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileAppsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .mobileApps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdMobileCarriersKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileCarriers', params] as const
}

export function useGetUserprofilesProfileIdMobileCarriers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileCarriersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).mobileCarriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdMobileCarriers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileCarriersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).mobileCarriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdMobileCarriersIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileCarriers/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdMobileCarriersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileCarriersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .mobileCarriers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdMobileCarriersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdMobileCarriersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .mobileCarriers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdOperatingSystemVersionsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/operatingSystemVersions', params] as const
}

export function useGetUserprofilesProfileIdOperatingSystemVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystemVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdOperatingSystemVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystemVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdOperatingSystemVersionsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystemVersions/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdOperatingSystemVersionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemVersionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystemVersions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdOperatingSystemVersionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemVersionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystemVersions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdOperatingSystemsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/operatingSystems', params] as const
}

export function useGetUserprofilesProfileIdOperatingSystems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdOperatingSystems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdOperatingSystemsDartIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystems/{dartId}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdOperatingSystemsDartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemsDartIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystems(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdOperatingSystemsDartId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdOperatingSystemsDartIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .operatingSystems(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlacementGroupsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).placementGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).placementGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdPlacementGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'PUT'] as const
}

export function usePutUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdPlacementGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementGroups']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementGroups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdPlacementGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'POST'] as const
}

export function usePostUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdPlacementGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdPlacementGroupsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdPlacementGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['placementGroups']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementGroups.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlacementGroupsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementGroups/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdPlacementGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placementGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlacementGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placementGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlacementStrategiesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementStrategiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementStrategiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdPlacementStrategiesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'PUT'] as const
}

export function usePutUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['placementStrategies']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdPlacementStrategiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['placementStrategies']['put']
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
              ReturnType<typeof client.userprofiles>['placementStrategies']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdPlacementStrategiesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'POST'] as const
}

export function usePostUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['placementStrategies']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdPlacementStrategiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['placementStrategies']['post']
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
              ReturnType<typeof client.userprofiles>['placementStrategies']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdPlacementStrategiesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdPlacementStrategiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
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
              ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlacementStrategiesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementStrategies/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdPlacementStrategiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementStrategiesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlacementStrategiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementStrategiesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdPlacementStrategiesIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdPlacementStrategiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdPlacementStrategiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placementStrategies(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlacementsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placements', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).placements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).placements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdPlacementsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'PUT'] as const
}

export function usePutUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdPlacementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placements.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdPlacementsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'POST'] as const
}

export function usePostUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdPlacementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdPlacementsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdPlacementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placements.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdPlacementsGeneratetagsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements/generatetags', 'POST'] as const
}

export function usePostUserprofilesProfileIdPlacementsGeneratetags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdPlacementsGeneratetagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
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
              ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .placements.generatetags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlacementsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/placements/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdPlacementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlacementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlacementsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .placements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlatformTypesKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/platformTypes', params] as const
}

export function useGetUserprofilesProfileIdPlatformTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlatformTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).platformTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlatformTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlatformTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).platformTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPlatformTypesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/platformTypes/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdPlatformTypesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlatformTypesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .platformTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPlatformTypesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPlatformTypesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .platformTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPostalCodesKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/postalCodes', params] as const
}

export function useGetUserprofilesProfileIdPostalCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPostalCodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).postalCodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPostalCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPostalCodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).postalCodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdPostalCodesCodeKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/postalCodes/{code}', params, params2] as const
}

export function useGetUserprofilesProfileIdPostalCodesCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPostalCodesCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .postalCodes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdPostalCodesCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdPostalCodesCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .postalCodes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/projects', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/projects/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdProjectsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsProjectIdInventoryItemsKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/inventoryItems',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdProjectsProjectIdInventoryItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdInventoryItemsKey(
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
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .inventoryItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsProjectIdInventoryItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdInventoryItemsKey(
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
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .inventoryItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsProjectIdInventoryItemsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/inventoryItems/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetUserprofilesProfileIdProjectsProjectIdInventoryItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdInventoryItemsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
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
          .userprofiles(params)
          .projects(params2)
          .inventoryItems(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsProjectIdInventoryItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdInventoryItemsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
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
          .userprofiles(params)
          .projects(params2)
          .inventoryItems(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orderDocuments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdProjectsProjectIdOrderDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsKey(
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
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .orderDocuments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsProjectIdOrderDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsKey(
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
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .orderDocuments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orderDocuments/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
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
          .userprofiles(params)
          .projects(params2)
          .orderDocuments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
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
          .userprofiles(params)
          .projects(params2)
          .orderDocuments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsProjectIdOrdersKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orders',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdProjectsProjectIdOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrdersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsProjectIdOrders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrdersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .projects(params2)
          .orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdProjectsProjectIdOrdersIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orders/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetUserprofilesProfileIdProjectsProjectIdOrdersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrdersIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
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
          .userprofiles(params)
          .projects(params2)
          .orders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdProjectsProjectIdOrdersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdProjectsProjectIdOrdersIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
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
          .userprofiles(params)
          .projects(params2)
          .orders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdRegionsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/regions', params] as const
}

export function useGetUserprofilesProfileIdRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRegionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRegionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdRemarketingListSharesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingListShares', 'PUT'] as const
}

export function usePutUserprofilesProfileIdRemarketingListShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdRemarketingListSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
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
              ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingListShares.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdRemarketingListSharesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingListShares', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdRemarketingListShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdRemarketingListSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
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
              ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingListShares.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdRemarketingListSharesRemarketingListIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingListShares/{remarketingListId}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdRemarketingListSharesRemarketingListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRemarketingListSharesRemarketingListIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingListShares(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdRemarketingListSharesRemarketingListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRemarketingListSharesRemarketingListIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingListShares(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdRemarketingListsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRemarketingListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRemarketingListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdRemarketingListsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'PUT'] as const
}

export function usePutUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdRemarketingListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingLists']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdRemarketingListsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'POST'] as const
}

export function usePostUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdRemarketingListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdRemarketingListsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdRemarketingListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingLists']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdRemarketingListsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingLists/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdRemarketingListsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRemarketingListsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdRemarketingListsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdRemarketingListsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .remarketingLists(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdReportsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/reports', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdReportsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports', 'POST'] as const
}

export function usePostUserprofilesProfileIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdReportsCompatiblefieldsQueryKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/compatiblefields/query',
    'POST',
  ] as const
}

export function usePostUserprofilesProfileIdReportsCompatiblefieldsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdReportsCompatiblefieldsQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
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
              ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .reports.compatiblefields.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdReportsReportIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', params, params2] as const
}

export function useGetUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsReportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsReportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdReportsReportIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'PUT'] as const
}

export function usePutUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdReportsReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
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
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdReportsReportIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdReportsReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdReportsReportIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdReportsReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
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
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdReportsReportIdFilesKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}/files',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdReportsReportIdFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsReportIdFilesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdReportsReportIdFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsReportIdFilesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdReportsReportIdFilesFileIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}/files/{fileId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetUserprofilesProfileIdReportsReportIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsReportIdFilesFileIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']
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
          .userprofiles(params)
          .reports(params2)
          .files(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdReportsReportIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdReportsReportIdFilesFileIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']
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
          .userprofiles(params)
          .reports(params2)
          .files(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdReportsReportIdRunKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}/run', 'POST'] as const
}

export function usePostUserprofilesProfileIdReportsReportIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdReportsReportIdRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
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
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .reports(params2)
          .run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdSitesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/sites', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdSitesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'PUT'] as const
}

export function usePutUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).sites.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdSitesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'POST'] as const
}

export function usePostUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).sites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdSitesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).sites.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdSitesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/sites/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdSitesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSitesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sites(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdSitesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSitesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sites(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdSizesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/sizes', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdSizes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSizesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sizes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdSizes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSizesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sizes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdSizesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sizes', 'POST'] as const
}

export function usePostUserprofilesProfileIdSizes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdSizesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.userprofiles(params).sizes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdSizesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/sizes/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdSizesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSizesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sizes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdSizesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSizesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).sizes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdSubaccountsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSubaccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).subaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSubaccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).subaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdSubaccountsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'PUT'] as const
}

export function usePutUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdSubaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .subaccounts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdSubaccountsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'POST'] as const
}

export function usePostUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdSubaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .subaccounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdSubaccountsKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdSubaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .subaccounts.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdSubaccountsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdSubaccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSubaccountsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .subaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdSubaccountsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdSubaccountsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .subaccounts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdTargetableRemarketingListsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options: Parameters<
    ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetableRemarketingLists',
    params,
    keyArgs,
  ] as const
}

export function useGetUserprofilesProfileIdTargetableRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetableRemarketingListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetableRemarketingLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdTargetableRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetableRemarketingListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetableRemarketingLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdTargetableRemarketingListsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetableRemarketingLists/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdTargetableRemarketingListsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetableRemarketingListsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetableRemarketingLists(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdTargetableRemarketingListsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetableRemarketingListsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetableRemarketingLists(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdTargetingTemplatesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetingTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetingTemplatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdTargetingTemplatesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'PUT'] as const
}

export function usePutUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdTargetingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdTargetingTemplatesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'POST'] as const
}

export function usePostUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdTargetingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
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
              ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdTargetingTemplatesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdTargetingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[0]
        options: Parameters<
          ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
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
              ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdTargetingTemplatesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetingTemplates/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdTargetingTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetingTemplatesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdTargetingTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdTargetingTemplatesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .targetingTemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdUserRolePermissionGroupsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/userRolePermissionGroups', params] as const
}

export function useGetUserprofilesProfileIdUserRolePermissionGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissionGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdUserRolePermissionGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissionGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdUserRolePermissionGroupsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissionGroups/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdUserRolePermissionGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissionGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdUserRolePermissionGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionGroupsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissionGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdUserRolePermissionsKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/userRolePermissions', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdUserRolePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdUserRolePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdUserRolePermissionsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissions/{id}',
    params,
    params2,
  ] as const
}

export function useGetUserprofilesProfileIdUserRolePermissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdUserRolePermissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolePermissionsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRolePermissions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdUserRolesKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', params, keyArgs] as const
}

export function useGetUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).userRoles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).userRoles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserprofilesProfileIdUserRolesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'PUT'] as const
}

export function usePutUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserprofilesProfileIdUserRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .userRoles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserprofilesProfileIdUserRolesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'POST'] as const
}

export function usePostUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserprofilesProfileIdUserRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .userRoles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserprofilesProfileIdUserRolesKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'PATCH'] as const
}

export function usePatchUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserprofilesProfileIdUserRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
        options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .userRoles.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdUserRolesIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdUserRolesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRoles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdUserRolesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdUserRolesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .userRoles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserprofilesProfileIdUserRolesIdKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles/{id}', 'DELETE'] as const
}

export function useDeleteUserprofilesProfileIdUserRolesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserprofilesProfileIdUserRolesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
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
              ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .userprofiles(params)
          .userRoles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdVideoFormatsKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/videoFormats', params] as const
}

export function useGetUserprofilesProfileIdVideoFormats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdVideoFormatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).videoFormats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdVideoFormats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdVideoFormatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.userprofiles(params).videoFormats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserprofilesProfileIdVideoFormatsIdKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/videoFormats/{id}', params, params2] as const
}

export function useGetUserprofilesProfileIdVideoFormatsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdVideoFormatsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .videoFormats(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserprofilesProfileIdVideoFormatsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserprofilesProfileIdVideoFormatsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .userprofiles(params)
          .videoFormats(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
