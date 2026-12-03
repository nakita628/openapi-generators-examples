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

export function getReportsKey() {
  return ['reports'] as const
}

export function getUserprofilesKey() {
  return ['userprofiles'] as const
}

export function getReportsReportIdFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reports>['files']>[0]>,
) {
  return [
    'reports',
    '/reports/{reportId}/files/{fileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getReportsReportIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reports>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsReportIdFilesFileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reports(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsReportIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reports>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsReportIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsReportIdFilesFileIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reports(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesQueryKey() {
  return ['userprofiles', '/userprofiles'] as const
}

export function getUserprofilesQueryOptions(
  options?: Parameters<typeof client.userprofiles.get>[0],
) {
  return {
    queryKey: getUserprofilesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.userprofiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofiles<
  TData = Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userprofiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
          ReturnType<typeof getUserprofilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userprofiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserprofilesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.userprofiles.get({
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

export function getUserprofilesProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}', toValue(params)] as const
}

export function getUserprofilesProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountActiveAdSummaries/{summaryAccountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountActiveAdSummaries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']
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
                  ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountActiveAdSummaries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissionGroups',
    toValue(params),
  ] as const
}

export function getUserprofilesProfileIdAccountPermissionGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAccountPermissionGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountPermissionGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountPermissionGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAccountPermissionGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountPermissionGroups.get({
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

export function getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissionGroups/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAccountPermissionGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountPermissionGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountPermissionGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountPermissionGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/accountPermissions', toValue(params)] as const
}

export function getUserprofilesProfileIdAccountPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAccountPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountPermissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAccountPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountPermissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissions/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAccountPermissionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAccountPermissionsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountPermissions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountPermissionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountPermissionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAccountPermissionsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountPermissions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountUserProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountUserProfiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdAccountUserProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAccountUserProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountUserProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountUserProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAccountUserProfilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountUserProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAccountUserProfilesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAccountUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAccountUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountUserProfiles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdAccountUserProfilesMutationOptions<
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

export function getPostUserprofilesProfileIdAccountUserProfilesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'POST'] as const
}

export function getPostUserprofilesProfileIdAccountUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAccountUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountUserProfiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdAccountUserProfilesMutationOptions<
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

export function getPatchUserprofilesProfileIdAccountUserProfilesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAccountUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAccountUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountUserProfiles.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdAccountUserProfilesMutationOptions<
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

export function getUserprofilesProfileIdAccountUserProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountUserProfiles/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAccountUserProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdAccountUserProfilesIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accountUserProfiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountUserProfilesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAccountUserProfilesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accountUserProfiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/accounts', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAccountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accounts', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).accounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdAccountsMutationOptions<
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

export function getPatchUserprofilesProfileIdAccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accounts', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accounts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdAccountsMutationOptions<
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

export function getUserprofilesProfileIdAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accounts/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAccountsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .accounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAccountsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .accounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/ads', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdAdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .ads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .ads.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).ads.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdAdsMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserprofilesProfileIdAdsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).ads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdAdsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchUserprofilesProfileIdAdsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).ads.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdAdsMutationOptions<TError, TOnMutateResult>(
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

export function getUserprofilesProfileIdAdsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['ads']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/ads/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAdsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['ads']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAdsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .ads(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['ads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAdsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .ads(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAdvertiserGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserGroups',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdAdvertiserGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAdvertiserGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdvertiserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAdvertiserGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .advertiserGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdvertiserGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdvertiserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdvertiserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserGroups']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdAdvertiserGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdAdvertiserGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdvertiserGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdvertiserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserGroups']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdAdvertiserGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdAdvertiserGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdvertiserGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdvertiserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdAdvertiserGroupsMutationOptions<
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

export function getUserprofilesProfileIdAdvertiserGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserGroups/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAdvertiserGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAdvertiserGroupsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdvertiserGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAdvertiserGroupsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .advertiserGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserGroups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdAdvertiserGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationOptions<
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

export function getUserprofilesProfileIdAdvertiserLandingPagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserLandingPages',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdAdvertiserLandingPagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdAdvertiserLandingPagesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserLandingPages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdvertiserLandingPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAdvertiserLandingPagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .advertiserLandingPages.get({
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

export function getPutUserprofilesProfileIdAdvertiserLandingPagesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdvertiserLandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserLandingPages.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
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

export function getPostUserprofilesProfileIdAdvertiserLandingPagesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdvertiserLandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserLandingPages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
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

export function getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserLandingPages.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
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

export function getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserLandingPages/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAdvertiserLandingPagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertiserLandingPages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdvertiserLandingPagesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .advertiserLandingPages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAdvertisersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertisers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdAdvertisersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAdvertisersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertisers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdvertisers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdvertisersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAdvertisersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .advertisers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdvertisersMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdvertisersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertisers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdAdvertisersMutationOptions<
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

export function getPostUserprofilesProfileIdAdvertisersMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdvertisersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertisers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdAdvertisersMutationOptions<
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

export function getPatchUserprofilesProfileIdAdvertisersMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdvertisersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertisers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdAdvertisersMutationOptions<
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

export function getUserprofilesProfileIdAdvertisersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertisers/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdAdvertisersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdAdvertisersIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .advertisers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdAdvertisersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdAdvertisersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdAdvertisersIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .advertisers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdBrowsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/browsers', toValue(params)] as const
}

export function getUserprofilesProfileIdBrowsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdBrowsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .browsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdBrowsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdBrowsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdBrowsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .browsers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCampaignsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdCampaignsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCampaignsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCampaignsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .campaigns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCampaignsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdCampaignsMutationOptions<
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

export function getPostUserprofilesProfileIdCampaignsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'POST'] as const
}

export function getPostUserprofilesProfileIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdCampaignsMutationOptions<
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

export function getPatchUserprofilesProfileIdCampaignsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdCampaignsMutationOptions<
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

export function getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['campaigns']
    >['campaignCreativeAssociations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns(toValue(params2))
        .campaignCreativeAssociations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['campaigns']
      >['campaignCreativeAssociations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .campaigns(toValue(params2))
          .campaignCreativeAssociations.get({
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

export function getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns(toValue(params2))
        .campaignCreativeAssociations.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationOptions<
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

export function getUserprofilesProfileIdCampaignsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/campaigns/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdCampaignsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCampaignsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .campaigns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCampaignsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCampaignsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .campaigns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdChangeLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/changeLogs', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdChangeLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdChangeLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .changeLogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdChangeLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdChangeLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdChangeLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .changeLogs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdChangeLogsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/changeLogs/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdChangeLogsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdChangeLogsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .changeLogs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdChangeLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdChangeLogsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdChangeLogsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .changeLogs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/cities', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdCitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .cities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .cities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdConnectionTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/connectionTypes', toValue(params)] as const
}

export function getUserprofilesProfileIdConnectionTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdConnectionTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .connectionTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdConnectionTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdConnectionTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdConnectionTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .connectionTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdConnectionTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/connectionTypes/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdConnectionTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdConnectionTypesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .connectionTypes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdConnectionTypesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdConnectionTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdConnectionTypesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .connectionTypes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdContentCategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/contentCategories',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdContentCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdContentCategoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .contentCategories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdContentCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdContentCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdContentCategoriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .contentCategories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdContentCategoriesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'PUT'] as const
}

export function getPutUserprofilesProfileIdContentCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdContentCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .contentCategories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdContentCategoriesMutationOptions<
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

export function getPostUserprofilesProfileIdContentCategoriesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'POST'] as const
}

export function getPostUserprofilesProfileIdContentCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdContentCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .contentCategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdContentCategoriesMutationOptions<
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

export function getPatchUserprofilesProfileIdContentCategoriesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdContentCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdContentCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .contentCategories.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['contentCategories']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdContentCategoriesMutationOptions<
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

export function getUserprofilesProfileIdContentCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/contentCategories/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdContentCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdContentCategoriesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .contentCategories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdContentCategoriesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdContentCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdContentCategoriesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .contentCategories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdContentCategoriesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdContentCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdContentCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .contentCategories(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdContentCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdContentCategoriesIdMutationOptions<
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

export function getPostUserprofilesProfileIdConversionsBatchinsertMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/conversions/batchinsert', 'POST'] as const
}

export function getPostUserprofilesProfileIdConversionsBatchinsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdConversionsBatchinsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .conversions.batchinsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdConversionsBatchinsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdConversionsBatchinsertMutationOptions<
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

export function getPostUserprofilesProfileIdConversionsBatchupdateMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/conversions/batchupdate', 'POST'] as const
}

export function getPostUserprofilesProfileIdConversionsBatchupdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdConversionsBatchupdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .conversions.batchupdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdConversionsBatchupdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdConversionsBatchupdateMutationOptions<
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

export function getUserprofilesProfileIdCountriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/countries', toValue(params)] as const
}

export function getUserprofilesProfileIdCountriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCountriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .countries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCountries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCountriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .countries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCountriesDartIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['countries']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/countries/{dartId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdCountriesDartIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['countries']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCountriesDartIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .countries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCountriesDartId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['countries']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCountriesDartIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCountriesDartIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .countries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeAssets/{advertiserId}/creativeAssets',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeAssets']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeAssets(toValue(params2))
        .creativeAssets.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeAssets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdCreativeFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCreativeFieldsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativeFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCreativeFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdCreativeFieldsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creativeFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativeFieldsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCreativeFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCreativeFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdCreativeFieldsMutationOptions<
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

export function getPostUserprofilesProfileIdCreativeFieldsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'POST'] as const
}

export function getPostUserprofilesProfileIdCreativeFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativeFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['creativeFields']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdCreativeFieldsMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativeFieldsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCreativeFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCreativeFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['creativeFields']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdCreativeFieldsMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['creativeFields']
    >['creativeFieldValues']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .creativeFieldValues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['creativeFields']
      >['creativeFieldValues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creativeFields(toValue(params2))
          .creativeFieldValues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'PUT',
  ] as const
}

export function getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .creativeFieldValues.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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

export function getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .creativeFieldValues.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'PATCH',
  ] as const
}

export function getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .creativeFieldValues.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
    >[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .creativeFieldValues(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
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
                    ReturnType<typeof client.userprofiles>['creativeFields']
                  >['creativeFieldValues']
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
                    ReturnType<typeof client.userprofiles>['creativeFields']
                  >['creativeFieldValues']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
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
        getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creativeFields(toValue(params2))
          .creativeFieldValues(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
    'DELETE',
  ] as const
}

export function getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .creativeFieldValues(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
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
                    ReturnType<typeof client.userprofiles>['creativeFields']
                  >['creativeFieldValues']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
    getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdCreativeFieldsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCreativeFieldsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativeFieldsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCreativeFieldsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCreativeFieldsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creativeFields(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdCreativeFieldsIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdCreativeFieldsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdCreativeFieldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeFields(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdCreativeFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdCreativeFieldsIdMutationOptions<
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

export function getUserprofilesProfileIdCreativeGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeGroups',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdCreativeGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCreativeGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCreativeGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdCreativeGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creativeGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativeGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCreativeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCreativeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdCreativeGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdCreativeGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdCreativeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['creativeGroups']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdCreativeGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativeGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCreativeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCreativeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['creativeGroups']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdCreativeGroupsMutationOptions<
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

export function getUserprofilesProfileIdCreativeGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeGroups/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdCreativeGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCreativeGroupsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creativeGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativeGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCreativeGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCreativeGroupsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creativeGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCreativesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creatives', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdCreativesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCreativesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreatives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCreativesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCreativesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creatives.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creatives.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdCreativesMutationOptions<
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

export function getPostUserprofilesProfileIdCreativesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'POST'] as const
}

export function getPostUserprofilesProfileIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creatives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdCreativesMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creatives.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdCreativesMutationOptions<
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

export function getUserprofilesProfileIdCreativesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creatives/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdCreativesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdCreativesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .creatives(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdCreativesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdCreativesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdCreativesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .creatives(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdCustomEventsBatchinsertMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/customEvents/batchinsert', 'POST'] as const
}

export function getPostUserprofilesProfileIdCustomEventsBatchinsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCustomEventsBatchinsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .customEvents.batchinsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCustomEventsBatchinsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdCustomEventsBatchinsertMutationOptions<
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

export function getPostUserprofilesProfileIdDimensionvaluesQueryMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/dimensionvalues/query', 'POST'] as const
}

export function getPostUserprofilesProfileIdDimensionvaluesQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdDimensionvaluesQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .dimensionvalues.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdDimensionvaluesQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdDimensionvaluesQueryMutationOptions<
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

export function getUserprofilesProfileIdDirectorySitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/directorySites',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdDirectorySitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdDirectorySitesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .directorySites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdDirectorySites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdDirectorySitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdDirectorySitesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .directorySites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdDirectorySitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/directorySites', 'POST'] as const
}

export function getPostUserprofilesProfileIdDirectorySitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdDirectorySitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .directorySites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdDirectorySites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['directorySites']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdDirectorySitesMutationOptions<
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

export function getUserprofilesProfileIdDirectorySitesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/directorySites/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdDirectorySitesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdDirectorySitesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .directorySites(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdDirectorySitesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdDirectorySitesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdDirectorySitesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .directorySites(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdDynamicTargetingKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/dynamicTargetingKeys',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdDynamicTargetingKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdDynamicTargetingKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .dynamicTargetingKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdDynamicTargetingKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdDynamicTargetingKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdDynamicTargetingKeysQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .dynamicTargetingKeys.get({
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

export function getPostUserprofilesProfileIdDynamicTargetingKeysMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/dynamicTargetingKeys', 'POST'] as const
}

export function getPostUserprofilesProfileIdDynamicTargetingKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdDynamicTargetingKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .dynamicTargetingKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdDynamicTargetingKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdDynamicTargetingKeysMutationOptions<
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

export function getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/dynamicTargetingKeys/{objectId}',
    'DELETE',
  ] as const
}

export function getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .dynamicTargetingKeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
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
    getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationOptions<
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

export function getUserprofilesProfileIdEventTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdEventTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdEventTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .eventTags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdEventTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdEventTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdEventTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .eventTags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdEventTagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'PUT'] as const
}

export function getPutUserprofilesProfileIdEventTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdEventTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .eventTags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdEventTagsMutationOptions<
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

export function getPostUserprofilesProfileIdEventTagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'POST'] as const
}

export function getPostUserprofilesProfileIdEventTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdEventTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .eventTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdEventTagsMutationOptions<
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

export function getPatchUserprofilesProfileIdEventTagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdEventTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdEventTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .eventTags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdEventTagsMutationOptions<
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

export function getUserprofilesProfileIdEventTagsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/eventTags/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdEventTagsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdEventTagsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .eventTags(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdEventTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdEventTagsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdEventTagsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .eventTags(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdEventTagsIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdEventTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdEventTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .eventTags(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdEventTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdEventTagsIdMutationOptions<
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

export function getUserprofilesProfileIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/files', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdFloodlightActivitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdFloodlightActivitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFloodlightActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdFloodlightActivitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .floodlightActivities.get({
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

export function getPutUserprofilesProfileIdFloodlightActivitiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'PUT'] as const
}

export function getPutUserprofilesProfileIdFloodlightActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdFloodlightActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdFloodlightActivitiesMutationOptions<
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

export function getPostUserprofilesProfileIdFloodlightActivitiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'POST'] as const
}

export function getPostUserprofilesProfileIdFloodlightActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdFloodlightActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdFloodlightActivitiesMutationOptions<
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

export function getPatchUserprofilesProfileIdFloodlightActivitiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdFloodlightActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdFloodlightActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdFloodlightActivitiesMutationOptions<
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

export function getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities/generatetag',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities.generatetag.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.userprofiles
                >['floodlightActivities']['generatetag']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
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
    getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationOptions<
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

export function getUserprofilesProfileIdFloodlightActivitiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdFloodlightActivitiesIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFloodlightActivitiesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdFloodlightActivitiesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .floodlightActivities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivities(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationOptions<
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

export function getUserprofilesProfileIdFloodlightActivityGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivityGroups',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivityGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdFloodlightActivityGroupsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivityGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFloodlightActivityGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdFloodlightActivityGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .floodlightActivityGroups.get({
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

export function getPutUserprofilesProfileIdFloodlightActivityGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdFloodlightActivityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivityGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdFloodlightActivityGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdFloodlightActivityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivityGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
      >[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivityGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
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

export function getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivityGroups/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivityGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightActivityGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFloodlightActivityGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['floodlightActivityGroups']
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
                  ReturnType<typeof client.userprofiles>['floodlightActivityGroups']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .floodlightActivityGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdFloodlightConfigurationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightConfigurations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdFloodlightConfigurationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdFloodlightConfigurationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightConfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFloodlightConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdFloodlightConfigurationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .floodlightConfigurations.get({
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

export function getPutUserprofilesProfileIdFloodlightConfigurationsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightConfigurations', 'PUT'] as const
}

export function getPutUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdFloodlightConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightConfigurations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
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

export function getPatchUserprofilesProfileIdFloodlightConfigurationsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightConfigurations', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
      >[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdFloodlightConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightConfigurations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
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

export function getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightConfigurations/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdFloodlightConfigurationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .floodlightConfigurations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdFloodlightConfigurationsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['floodlightConfigurations']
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
                  ReturnType<typeof client.userprofiles>['floodlightConfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .floodlightConfigurations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdLanguagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/languages', toValue(params)] as const
}

export function getUserprofilesProfileIdLanguagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdLanguagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .languages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdLanguagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .languages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMetrosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/metros', toValue(params)] as const
}

export function getUserprofilesProfileIdMetrosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdMetrosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .metros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdMetros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdMetrosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdMetrosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .metros.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/mobileApps', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdMobileAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdMobileAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .mobileApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdMobileApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdMobileAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdMobileAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .mobileApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileAppsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/mobileApps/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdMobileAppsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdMobileAppsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .mobileApps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdMobileAppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdMobileAppsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdMobileAppsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .mobileApps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileCarriersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileCarriers', toValue(params)] as const
}

export function getUserprofilesProfileIdMobileCarriersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdMobileCarriersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .mobileCarriers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdMobileCarriers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdMobileCarriersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdMobileCarriersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .mobileCarriers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileCarriersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/mobileCarriers/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdMobileCarriersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdMobileCarriersIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .mobileCarriers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdMobileCarriersId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdMobileCarriersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdMobileCarriersIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .mobileCarriers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystemVersions',
    toValue(params),
  ] as const
}

export function getUserprofilesProfileIdOperatingSystemVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdOperatingSystemVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .operatingSystemVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdOperatingSystemVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdOperatingSystemVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .operatingSystemVersions.get({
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

export function getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystemVersions/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdOperatingSystemVersionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .operatingSystemVersions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdOperatingSystemVersionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .operatingSystemVersions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/operatingSystems', toValue(params)] as const
}

export function getUserprofilesProfileIdOperatingSystemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdOperatingSystemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .operatingSystems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdOperatingSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdOperatingSystemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .operatingSystems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemsDartIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystems/{dartId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdOperatingSystemsDartIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdOperatingSystemsDartIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .operatingSystems(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdOperatingSystemsDartId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdOperatingSystemsDartIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdOperatingSystemsDartIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .operatingSystems(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlacementGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementGroups',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdPlacementGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlacementGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlacementGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlacementGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdPlacementGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .placementGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdPlacementGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdPlacementGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdPlacementGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementGroups']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdPlacementGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementGroups']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdPlacementGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdPlacementGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdPlacementGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdPlacementGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['placementGroups']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdPlacementGroupsMutationOptions<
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

export function getUserprofilesProfileIdPlacementGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementGroups/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdPlacementGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlacementGroupsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlacementGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlacementGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPlacementGroupsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .placementGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlacementStrategiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementStrategies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdPlacementStrategiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlacementStrategiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementStrategies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlacementStrategies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdPlacementStrategiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .placementStrategies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdPlacementStrategiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'PUT'] as const
}

export function getPutUserprofilesProfileIdPlacementStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdPlacementStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementStrategies.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdPlacementStrategiesMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementStrategiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementStrategies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdPlacementStrategiesMutationOptions<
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

export function getPatchUserprofilesProfileIdPlacementStrategiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdPlacementStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdPlacementStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementStrategies.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdPlacementStrategiesMutationOptions<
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

export function getUserprofilesProfileIdPlacementStrategiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementStrategies/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdPlacementStrategiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdPlacementStrategiesIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementStrategies(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlacementStrategiesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdPlacementStrategiesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .placementStrategies(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placementStrategies(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationOptions<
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

export function getUserprofilesProfileIdPlacementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placements', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdPlacementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlacementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlacements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlacementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPlacementsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .placements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdPlacementsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'PUT'] as const
}

export function getPutUserprofilesProfileIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placements.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdPlacementsMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdPlacementsMutationOptions<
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

export function getPatchUserprofilesProfileIdPlacementsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placements.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdPlacementsMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementsGeneratetagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements/generatetags', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementsGeneratetagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementsGeneratetagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placements.generatetags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacementsGeneratetags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdPlacementsGeneratetagsMutationOptions<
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

export function getUserprofilesProfileIdPlacementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['placements']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placements/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdPlacementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['placements']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlacementsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .placements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlacementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['placements']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlacementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPlacementsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .placements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlatformTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/platformTypes', toValue(params)] as const
}

export function getUserprofilesProfileIdPlatformTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlatformTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .platformTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlatformTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlatformTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPlatformTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .platformTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlatformTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/platformTypes/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdPlatformTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPlatformTypesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .platformTypes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPlatformTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPlatformTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPlatformTypesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .platformTypes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPostalCodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/postalCodes', toValue(params)] as const
}

export function getUserprofilesProfileIdPostalCodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPostalCodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .postalCodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPostalCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPostalCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPostalCodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .postalCodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPostalCodesCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/postalCodes/{code}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdPostalCodesCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdPostalCodesCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .postalCodes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdPostalCodesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdPostalCodesCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdPostalCodesCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .postalCodes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/projects', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdProjectsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdProjectsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdProjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdProjectsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdProjectsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdProjectsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/inventoryItems',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .inventoryItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsProjectIdInventoryItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['projects']
                >['inventoryItems']['get']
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
                  ReturnType<typeof client.userprofiles>['projects']
                >['inventoryItems']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .inventoryItems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/inventoryItems/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .inventoryItems(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsProjectIdInventoryItemsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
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
        getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .inventoryItems(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orderDocuments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .orderDocuments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsProjectIdOrderDocuments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['projects']
                >['orderDocuments']['get']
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
                  ReturnType<typeof client.userprofiles>['projects']
                >['orderDocuments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .orderDocuments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orderDocuments/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .orderDocuments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsProjectIdOrderDocumentsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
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
        getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .orderDocuments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orders',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsProjectIdOrders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .orders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orders/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .projects(toValue(params2))
        .orders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdProjectsProjectIdOrdersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .projects(toValue(params2))
          .orders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdRegionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/regions', toValue(params)] as const
}

export function getUserprofilesProfileIdRegionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdRegionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .regions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdRegionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .regions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdRemarketingListSharesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingListShares', 'PUT'] as const
}

export function getPutUserprofilesProfileIdRemarketingListSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdRemarketingListSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingListShares.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdRemarketingListShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdRemarketingListSharesMutationOptions<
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

export function getPatchUserprofilesProfileIdRemarketingListSharesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingListShares', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdRemarketingListSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdRemarketingListSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingListShares.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdRemarketingListShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdRemarketingListSharesMutationOptions<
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

export function getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingListShares/{remarketingListId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingListShares(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdRemarketingListSharesRemarketingListId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .remarketingListShares(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdRemarketingListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingLists',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdRemarketingListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdRemarketingListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingLists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdRemarketingLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdRemarketingListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdRemarketingListsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .remarketingLists.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdRemarketingListsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'PUT'] as const
}

export function getPutUserprofilesProfileIdRemarketingListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdRemarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingLists.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingLists']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdRemarketingListsMutationOptions<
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

export function getPostUserprofilesProfileIdRemarketingListsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'POST'] as const
}

export function getPostUserprofilesProfileIdRemarketingListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdRemarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingLists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingLists']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdRemarketingListsMutationOptions<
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

export function getPatchUserprofilesProfileIdRemarketingListsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdRemarketingListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdRemarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingLists.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['remarketingLists']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdRemarketingListsMutationOptions<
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

export function getUserprofilesProfileIdRemarketingListsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingLists/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdRemarketingListsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdRemarketingListsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .remarketingLists(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdRemarketingListsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdRemarketingListsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdRemarketingListsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .remarketingLists(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/reports', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdReportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdReportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .reports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdReportsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports', 'POST'] as const
}

export function getPostUserprofilesProfileIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdReportsMutationOptions<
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

export function getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/compatiblefields/query',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports.compatiblefields.query.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.userprofiles
                >['reports']['compatiblefields']['query']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationOptions<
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

export function getUserprofilesProfileIdReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdReportsReportIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdReportsReportIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .reports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdReportsReportIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'PUT'] as const
}

export function getPutUserprofilesProfileIdReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdReportsReportIdMutationOptions<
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

export function getDeleteUserprofilesProfileIdReportsReportIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdReportsReportIdMutationOptions<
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

export function getPatchUserprofilesProfileIdReportsReportIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdReportsReportIdMutationOptions<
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

export function getUserprofilesProfileIdReportsReportIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}/files',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdReportsReportIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdReportsReportIdFilesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdReportsReportIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdReportsReportIdFilesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .reports(toValue(params2))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}/files/{fileId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUserprofilesProfileIdReportsReportIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .files(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdReportsReportIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .reports(toValue(params2))
          .files(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdReportsReportIdRunMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}/run', 'POST'] as const
}

export function getPostUserprofilesProfileIdReportsReportIdRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdReportsReportIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .reports(toValue(params2))
        .run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdReportsReportIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['reports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdReportsReportIdRunMutationOptions<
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

export function getUserprofilesProfileIdSitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/sites', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdSitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdSitesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .sites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdSitesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .sites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdSitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'PUT'] as const
}

export function getPutUserprofilesProfileIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).sites.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdSitesMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserprofilesProfileIdSitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'POST'] as const
}

export function getPostUserprofilesProfileIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdSitesMutationOptions<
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

export function getPatchUserprofilesProfileIdSitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).sites.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdSitesMutationOptions<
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

export function getUserprofilesProfileIdSitesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['sites']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/sites/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdSitesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['sites']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdSitesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .sites(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdSitesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['sites']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdSitesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdSitesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .sites(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdSizesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/sizes', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdSizesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdSizesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .sizes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdSizes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdSizesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdSizesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .sizes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdSizesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sizes', 'POST'] as const
}

export function getPostUserprofilesProfileIdSizesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdSizesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(toValue(params)).sizes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdSizes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdSizesMutationOptions<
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

export function getUserprofilesProfileIdSizesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/sizes/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdSizesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdSizesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .sizes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdSizesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdSizesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdSizesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .sizes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdSubaccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/subaccounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdSubaccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdSubaccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .subaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdSubaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdSubaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdSubaccountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .subaccounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdSubaccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'PUT'] as const
}

export function getPutUserprofilesProfileIdSubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .subaccounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdSubaccountsMutationOptions<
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

export function getPostUserprofilesProfileIdSubaccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'POST'] as const
}

export function getPostUserprofilesProfileIdSubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .subaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdSubaccountsMutationOptions<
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

export function getPatchUserprofilesProfileIdSubaccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdSubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .subaccounts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdSubaccountsMutationOptions<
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

export function getUserprofilesProfileIdSubaccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/subaccounts/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdSubaccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdSubaccountsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .subaccounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdSubaccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdSubaccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdSubaccountsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .subaccounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdTargetableRemarketingListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options: Parameters<
    ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetableRemarketingLists',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdTargetableRemarketingListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options: Parameters<
    ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdTargetableRemarketingListsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetableRemarketingLists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdTargetableRemarketingLists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdTargetableRemarketingListsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .targetableRemarketingLists.get({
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

export function getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetableRemarketingLists/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdTargetableRemarketingListsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetableRemarketingLists(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdTargetableRemarketingListsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['targetableRemarketingLists']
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
                  ReturnType<typeof client.userprofiles>['targetableRemarketingLists']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .targetableRemarketingLists(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdTargetingTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetingTemplates',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdTargetingTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdTargetingTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetingTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdTargetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdTargetingTemplatesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .targetingTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdTargetingTemplatesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'PUT'] as const
}

export function getPutUserprofilesProfileIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetingTemplates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdTargetingTemplatesMutationOptions<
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

export function getPostUserprofilesProfileIdTargetingTemplatesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'POST'] as const
}

export function getPostUserprofilesProfileIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetingTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdTargetingTemplatesMutationOptions<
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

export function getPatchUserprofilesProfileIdTargetingTemplatesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetingTemplates.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdTargetingTemplatesMutationOptions<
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

export function getUserprofilesProfileIdTargetingTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetingTemplates/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdTargetingTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdTargetingTemplatesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .targetingTemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdTargetingTemplatesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdTargetingTemplatesIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .targetingTemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissionGroups',
    toValue(params),
  ] as const
}

export function getUserprofilesProfileIdUserRolePermissionGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdUserRolePermissionGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRolePermissionGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdUserRolePermissionGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdUserRolePermissionGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .userRolePermissionGroups.get({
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

export function getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissionGroups/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdUserRolePermissionGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRolePermissionGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdUserRolePermissionGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['userRolePermissionGroups']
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
                  ReturnType<typeof client.userprofiles>['userRolePermissionGroups']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .userRolePermissionGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdUserRolePermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdUserRolePermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRolePermissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdUserRolePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdUserRolePermissionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .userRolePermissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0]
  >,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissions/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdUserRolePermissionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserprofilesProfileIdUserRolePermissionsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRolePermissions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdUserRolePermissionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserprofilesProfileIdUserRolePermissionsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .userRolePermissions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', toValue(params), keyArgs] as const
}

export function getUserprofilesProfileIdUserRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdUserRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRoles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdUserRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdUserRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdUserRolesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .userRoles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdUserRolesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'PUT'] as const
}

export function getPutUserprofilesProfileIdUserRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdUserRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRoles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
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
  const mutationDefaults = getPutUserprofilesProfileIdUserRolesMutationOptions<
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

export function getPostUserprofilesProfileIdUserRolesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'POST'] as const
}

export function getPostUserprofilesProfileIdUserRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdUserRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRoles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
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
  const mutationDefaults = getPostUserprofilesProfileIdUserRolesMutationOptions<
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

export function getPatchUserprofilesProfileIdUserRolesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdUserRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdUserRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRoles.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
            options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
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
  const mutationDefaults = getPatchUserprofilesProfileIdUserRolesMutationOptions<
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

export function getUserprofilesProfileIdUserRolesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRoles/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdUserRolesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdUserRolesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRoles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdUserRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdUserRolesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdUserRolesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .userRoles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdUserRolesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdUserRolesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdUserRolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .userRoles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdUserRolesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdUserRolesIdMutationOptions<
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

export function getUserprofilesProfileIdVideoFormatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
) {
  return ['userprofiles', '/userprofiles/{profileId}/videoFormats', toValue(params)] as const
}

export function getUserprofilesProfileIdVideoFormatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdVideoFormatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .videoFormats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdVideoFormats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdVideoFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdVideoFormatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .videoFormats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdVideoFormatsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0]>,
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/videoFormats/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserprofilesProfileIdVideoFormatsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserprofilesProfileIdVideoFormatsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .userprofiles(toValue(params))
        .videoFormats(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserprofilesProfileIdVideoFormatsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.userprofiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserprofilesProfileIdVideoFormatsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserprofilesProfileIdVideoFormatsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .userprofiles(toValue(params))
          .videoFormats(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
