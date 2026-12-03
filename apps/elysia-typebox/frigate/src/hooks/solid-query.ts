import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAudioKey() {
  return ['audio'] as const
}

export function getAudioLabelsKey() {
  return ['audio_labels'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getCameraKey() {
  return ['camera'] as const
}

export function getCamerasKey() {
  return ['cameras'] as const
}

export function getCasesKey() {
  return ['cases'] as const
}

export function getCategorizedObjectNamesKey() {
  return ['categorized_object_names'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getClassificationKey() {
  return ['classification'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDebugReplayKey() {
  return ['debug_replay'] as const
}

export function getDescriptionKey() {
  return ['description'] as const
}

export function getEventIdsKey() {
  return ['event_ids'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getFacesKey() {
  return ['faces'] as const
}

export function getFfmpegKey() {
  return ['ffmpeg'] as const
}

export function getFfprobeKey() {
  return ['ffprobe'] as const
}

export function getGenaiKey() {
  return ['genai'] as const
}

export function getGo2rtcKey() {
  return ['go2rtc'] as const
}

export function getHardwareKey() {
  return ['hardware'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getKeyframeAnalysisKey() {
  return ['keyframe_analysis'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getLprKey() {
  return ['lpr'] as const
}

export function getMediaKey() {
  return ['media'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getNoticesKey() {
  return ['notices'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getNvinfoKey() {
  return ['nvinfo'] as const
}

export function getOnvifKey() {
  return ['onvif'] as const
}

export function getPlusKey() {
  return ['plus'] as const
}

export function getPreviewKey() {
  return ['preview'] as const
}

export function getProfileKey() {
  return ['profile'] as const
}

export function getProfilesKey() {
  return ['profiles'] as const
}

export function getRecognizedLicensePlatesKey() {
  return ['recognized_license_plates'] as const
}

export function getRecordingsKey() {
  return ['recordings'] as const
}

export function getReindexKey() {
  return ['reindex'] as const
}

export function getReolinkKey() {
  return ['reolink'] as const
}

export function getRestartKey() {
  return ['restart'] as const
}

export function getReviewKey() {
  return ['review'] as const
}

export function getReviewIdsKey() {
  return ['review_ids'] as const
}

export function getReviewsKey() {
  return ['reviews'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getSubLabelsKey() {
  return ['sub_labels'] as const
}

export function getTimelineKey() {
  return ['timeline'] as const
}

export function getTriggerKey() {
  return ['trigger'] as const
}

export function getTriggersKey() {
  return ['triggers'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVainfoKey() {
  return ['vainfo'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getVlmKey() {
  return ['vlm'] as const
}

export function getVodKey() {
  return ['vod'] as const
}

export function getCameraNameKey() {
  return ['{camera_name}'] as const
}

export function getAnalyticsPreviewQueryKey() {
  return ['analytics', '/analytics/preview'] as const
}

export function getAnalyticsPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.preview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.preview.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.preview.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.preview.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsPreviewQueryKey>
  >({
    queryKey: getAnalyticsPreviewQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.preview.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnalyticsPreview<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.preview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.preview.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.preview.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnalyticsPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.preview.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnalyticsPreviewQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthFirstTimeLoginQueryKey() {
  return ['auth', '/auth/first_time_login'] as const
}

export function getAuthFirstTimeLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.first_time_login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.first_time_login.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.first_time_login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.first_time_login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthFirstTimeLoginQueryKey>
  >({
    queryKey: getAuthFirstTimeLoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.first_time_login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthFirstTimeLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.first_time_login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.first_time_login.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.first_time_login.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthFirstTimeLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.first_time_login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthFirstTimeLoginQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthQueryKey() {
  return ['auth', '/auth'] as const
}

export function getAuthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthQueryKey>
  >({
    queryKey: getAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProfileQueryKey() {
  return ['profile', '/profile'] as const
}

export function getProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfileQueryKey>
  >({
    queryKey: getProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogoutQueryKey>
  >({
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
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
    const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'DELETE'] as const
}

export function getDeleteUsersUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUsersUsernamePasswordMutationKey() {
  return ['users', '/users/{username}/password', 'PUT'] as const
}

export function getPutUsersUsernamePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUsernamePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUsernamePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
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
    const mutationDefaults = getPutUsersUsernamePasswordMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUsersUsernameRoleMutationKey() {
  return ['users', '/users/{username}/role', 'PUT'] as const
}

export function getPutUsersUsernameRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['role']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['role']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['role']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUsernameRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).role.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUsernameRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['role']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['role']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['role']['put']>[1]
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
    const mutationDefaults = getPutUsersUsernameRoleMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGo2rtcStreamsQueryKey() {
  return ['go2rtc', '/go2rtc/streams'] as const
}

export function getGo2rtcStreamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.go2rtc.streams.get>>['error'], null>,
>(options?: Parameters<typeof client.go2rtc.streams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGo2rtcStreamsQueryKey>
  >({
    queryKey: getGo2rtcStreamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.go2rtc.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGo2rtcStreams<
  TData = Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.go2rtc.streams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGo2rtcStreamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.go2rtc.streams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGo2rtcStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGo2rtcStreamsStreamNameQueryKey(
  params: Parameters<typeof client.go2rtc.streams>[0],
) {
  return ['go2rtc', '/go2rtc/streams/{stream_name}', params] as const
}

export function getGo2rtcStreamsStreamNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.go2rtc.streams>[0],
  options?: Parameters<ReturnType<typeof client.go2rtc.streams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGo2rtcStreamsStreamNameQueryKey>
  >({
    queryKey: getGo2rtcStreamsStreamNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.go2rtc
        .streams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGo2rtcStreamsStreamName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.go2rtc.streams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGo2rtcStreamsStreamNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.go2rtc.streams>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGo2rtcStreamsStreamNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutGo2rtcStreamsStreamNameMutationKey() {
  return ['go2rtc', '/go2rtc/streams/{stream_name}', 'PUT'] as const
}

export function getPutGo2rtcStreamsStreamNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.go2rtc.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.go2rtc.streams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.go2rtc.streams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGo2rtcStreamsStreamNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.go2rtc.streams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGo2rtcStreamsStreamName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.go2rtc.streams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.go2rtc.streams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.go2rtc.streams>['put']>[1]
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
    const mutationDefaults = getPutGo2rtcStreamsStreamNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGo2rtcStreamsStreamNameMutationKey() {
  return ['go2rtc', '/go2rtc/streams/{stream_name}', 'DELETE'] as const
}

export function getDeleteGo2rtcStreamsStreamNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.go2rtc.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.go2rtc.streams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.go2rtc.streams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGo2rtcStreamsStreamNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.go2rtc.streams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGo2rtcStreamsStreamName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.go2rtc.streams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.go2rtc.streams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.go2rtc.streams>['delete']>[1]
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
    const mutationDefaults = getDeleteGo2rtcStreamsStreamNameMutationOptions<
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

export function getGo2rtcStreamsStreamNameBitrateQueryKey(
  params: Parameters<typeof client.go2rtc.streams>[0],
) {
  return ['go2rtc', '/go2rtc/streams/{stream_name}/bitrate', params] as const
}

export function getGo2rtcStreamsStreamNameBitrateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.go2rtc.streams>[0],
  options?: Parameters<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGo2rtcStreamsStreamNameBitrateQueryKey>
  >({
    queryKey: getGo2rtcStreamsStreamNameBitrateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.go2rtc
        .streams(params)
        .bitrate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGo2rtcStreamsStreamNameBitrate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.go2rtc.streams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGo2rtcStreamsStreamNameBitrateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGo2rtcStreamsStreamNameBitrateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFfprobeQueryKey(options?: Parameters<typeof client.ffprobe.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ffprobe', '/ffprobe', keyArgs] as const
}

export function getFfprobeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffprobe.get>>['error'], null>,
>(options?: Parameters<typeof client.ffprobe.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFfprobeQueryKey>
  >({
    queryKey: getFfprobeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ffprobe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFfprobe<
  TData = Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffprobe.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFfprobeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ffprobe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFfprobeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getKeyframeAnalysisQueryKey(
  options?: Parameters<typeof client.keyframe_analysis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keyframe_analysis', '/keyframe_analysis', keyArgs] as const
}

export function getKeyframeAnalysisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.keyframe_analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keyframe_analysis.get>>['error'], null>,
>(options?: Parameters<typeof client.keyframe_analysis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keyframe_analysis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeyframeAnalysisQueryKey>
  >({
    queryKey: getKeyframeAnalysisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keyframe_analysis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKeyframeAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.keyframe_analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keyframe_analysis.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.keyframe_analysis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKeyframeAnalysisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keyframe_analysis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeyframeAnalysisQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFfprobeSnapshotQueryKey(
  options?: Parameters<typeof client.ffprobe.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ffprobe', '/ffprobe/snapshot', keyArgs] as const
}

export function getFfprobeSnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.ffprobe.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFfprobeSnapshotQueryKey>
  >({
    queryKey: getFfprobeSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ffprobe.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFfprobeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFfprobeSnapshotQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ffprobe.snapshot.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFfprobeSnapshotQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReolinkDetectQueryKey(
  options?: Parameters<typeof client.reolink.detect.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reolink', '/reolink/detect', keyArgs] as const
}

export function getReolinkDetectQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reolink.detect.get>>['error'], null>,
>(options?: Parameters<typeof client.reolink.detect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReolinkDetectQueryKey>
  >({
    queryKey: getReolinkDetectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reolink.detect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReolinkDetect<
  TData = Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reolink.detect.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReolinkDetectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reolink.detect.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReolinkDetectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOnvifProbeQueryKey(options?: Parameters<typeof client.onvif.probe.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['onvif', '/onvif/probe', keyArgs] as const
}

export function getOnvifProbeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.onvif.probe.get>>['error'], null>,
>(options?: Parameters<typeof client.onvif.probe.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOnvifProbeQueryKey>
  >({
    queryKey: getOnvifProbeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.onvif.probe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOnvifProbe<
  TData = Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.onvif.probe.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOnvifProbeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.onvif.probe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOnvifProbeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteCamerasCameraNameMutationKey() {
  return ['cameras', '/cameras/{camera_name}', 'DELETE'] as const
}

export function getDeleteCamerasCameraNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cameras>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cameras>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cameras>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cameras>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cameras>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCamerasCameraNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cameras(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCamerasCameraName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cameras>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cameras>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cameras>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cameras>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cameras>['delete']>[1]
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
    const mutationDefaults = getDeleteCamerasCameraNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutCameraCameraNameSetFeatureSubCommandMutationKey() {
  return ['camera', '/camera/{camera_name}/set/{feature}/{sub_command}', 'PUT'] as const
}

export function getPutCameraCameraNameSetFeatureSubCommandMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.camera>[0],
  params2: Parameters<ReturnType<typeof client.camera>['set']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.camera>['set']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCameraCameraNameSetFeatureSubCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.camera(params).set(params2)(params3).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCameraCameraNameSetFeatureSubCommand<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.camera>[0],
  params2: () => Parameters<ReturnType<typeof client.camera>['set']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.camera>['set']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']
            >[1]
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
    const mutationDefaults = getPutCameraCameraNameSetFeatureSubCommandMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutCameraCameraNameSetFeatureMutationKey() {
  return ['camera', '/camera/{camera_name}/set/{feature}', 'PUT'] as const
}

export function getPutCameraCameraNameSetFeatureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.camera>[0],
  params2: Parameters<ReturnType<typeof client.camera>['set']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.camera>['set']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.camera>['set']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCameraCameraNameSetFeatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.camera(params).set(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCameraCameraNameSetFeature<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.camera>[0],
  params2: () => Parameters<ReturnType<typeof client.camera>['set']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.camera>['set']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.camera>['set']>['put']>[1]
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
    const mutationDefaults = getPutCameraCameraNameSetFeatureMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getChatToolsQueryKey() {
  return ['chat', '/chat/tools'] as const
}

export function getChatToolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.tools.get>>['error'], null>,
>(options?: Parameters<typeof client.chat.tools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatToolsQueryKey>
  >({
    queryKey: getChatToolsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChatTools<
  TData = Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.tools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChatToolsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.tools.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChatToolsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostChatExecuteMutationKey() {
  return ['chat', '/chat/execute', 'POST'] as const
}

export function getPostChatExecuteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.execute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.execute.post>[0]
      options?: Parameters<typeof client.chat.execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChatExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.execute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.execute.post>[0]
            options?: Parameters<typeof client.chat.execute.post>[1]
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
    const mutationDefaults = getPostChatExecuteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostChatCompletionMutationKey() {
  return ['chat', '/chat/completion', 'POST'] as const
}

export function getPostChatCompletionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.completion.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.completion.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.completion.post>[0]
      options?: Parameters<typeof client.chat.completion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatCompletionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.completion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChatCompletion<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.completion.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.completion.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.completion.post>[0]
            options?: Parameters<typeof client.chat.completion.post>[1]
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
    const mutationDefaults = getPostChatCompletionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVlmMonitorQueryKey() {
  return ['vlm', '/vlm/monitor'] as const
}

export function getVlmMonitorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.get>>['error'], null>,
>(options?: Parameters<typeof client.vlm.monitor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVlmMonitorQueryKey>
  >({
    queryKey: getVlmMonitorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vlm.monitor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVlmMonitor<
  TData = Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVlmMonitorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vlm.monitor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVlmMonitorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVlmMonitorMutationKey() {
  return ['vlm', '/vlm/monitor', 'POST'] as const
}

export function getPostVlmMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vlm.monitor.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vlm.monitor.post>[0]
      options?: Parameters<typeof client.vlm.monitor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVlmMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vlm.monitor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVlmMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vlm.monitor.post>[0]
            options?: Parameters<typeof client.vlm.monitor.post>[1]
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
    const mutationDefaults = getPostVlmMonitorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVlmMonitorMutationKey() {
  return ['vlm', '/vlm/monitor', 'DELETE'] as const
}

export function getDeleteVlmMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vlm.monitor.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.vlm.monitor.delete>[0]
      options?: Parameters<typeof client.vlm.monitor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVlmMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vlm.monitor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVlmMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.vlm.monitor.delete>[0]
            options?: Parameters<typeof client.vlm.monitor.delete>[1]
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
    const mutationDefaults = getDeleteVlmMonitorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFacesQueryKey() {
  return ['faces', '/faces'] as const
}

export function getFacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faces.get>>['error'], null>,
>(options?: Parameters<typeof client.faces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacesQueryKey>
  >({
    queryKey: getFacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.faces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFaces<
  TData = Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.faces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFacesReprocessMutationKey() {
  return ['faces', '/faces/reprocess', 'POST'] as const
}

export function getPostFacesReprocessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.reprocess.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.faces.reprocess.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.faces.reprocess.post>[0]
      options?: Parameters<typeof client.faces.reprocess.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesReprocessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces.reprocess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesReprocess<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.reprocess.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faces.reprocess.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faces.reprocess.post>[0]
            options?: Parameters<typeof client.faces.reprocess.post>[1]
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
    const mutationDefaults = getPostFacesReprocessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFacesTrainNameClassifyMutationKey() {
  return ['faces', '/faces/train/{name}/classify', 'POST'] as const
}

export function getPostFacesTrainNameClassifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces.train>['classify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces.train>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces.train>['classify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces.train>['classify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.faces.train>['classify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesTrainNameClassifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces.train(params).classify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesTrainNameClassify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces.train>['classify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces.train>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces.train>['classify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces.train>['classify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faces.train>['classify']['post']>[1]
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
    const mutationDefaults = getPostFacesTrainNameClassifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFacesNameCreateMutationKey() {
  return ['faces', '/faces/{name}/create', 'POST'] as const
}

export function getPostFacesNameCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces>['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.faces>['create']['post']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesNameCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesNameCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.faces>['create']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['create']['post']>[1]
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
    const mutationDefaults = getPostFacesNameCreateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFacesNameRegisterMutationKey() {
  return ['faces', '/faces/{name}/register', 'POST'] as const
}

export function getPostFacesNameRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces>['register']['post']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesNameRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesNameRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['register']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces>['register']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['register']['post']>[1]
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
    const mutationDefaults = getPostFacesNameRegisterMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFacesRecognizeMutationKey() {
  return ['faces', '/faces/recognize', 'POST'] as const
}

export function getPostFacesRecognizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.recognize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.faces.recognize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.faces.recognize.post>[0]
      options?: Parameters<typeof client.faces.recognize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesRecognizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces.recognize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesRecognize<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.recognize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faces.recognize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faces.recognize.post>[0]
            options?: Parameters<typeof client.faces.recognize.post>[1]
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
    const mutationDefaults = getPostFacesRecognizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFacesNameReclassifyMutationKey() {
  return ['faces', '/faces/{name}/reclassify', 'POST'] as const
}

export function getPostFacesNameReclassifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['reclassify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces>['reclassify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces>['reclassify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['reclassify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesNameReclassifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).reclassify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesNameReclassify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['reclassify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['reclassify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces>['reclassify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['reclassify']['post']>[1]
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
    const mutationDefaults = getPostFacesNameReclassifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFacesNameDeleteMutationKey() {
  return ['faces', '/faces/{name}/delete', 'POST'] as const
}

export function getPostFacesNameDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces>['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces>['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFacesNameDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFacesNameDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces>['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['delete']['post']>[1]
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
    const mutationDefaults = getPostFacesNameDeleteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutFacesOldNameRenameMutationKey() {
  return ['faces', '/faces/{old_name}/rename', 'PUT'] as const
}

export function getPutFacesOldNameRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['rename']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.faces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.faces>['rename']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.faces>['rename']['put']>[0]
      options?: Parameters<ReturnType<typeof client.faces>['rename']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFacesOldNameRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.faces(params).rename.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFacesOldNameRename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['rename']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.faces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.faces>['rename']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.faces>['rename']['put']>[0]
            options?: Parameters<ReturnType<typeof client.faces>['rename']['put']>[1]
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
    const mutationDefaults = getPutFacesOldNameRenameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutLprReprocessMutationKey() {
  return ['lpr', '/lpr/reprocess', 'PUT'] as const
}

export function getPutLprReprocessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lpr.reprocess.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lpr.reprocess.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lpr.reprocess.put>[0]
      options: Parameters<typeof client.lpr.reprocess.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLprReprocessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lpr.reprocess.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLprReprocess<
  TError = Exclude<Awaited<ReturnType<typeof client.lpr.reprocess.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lpr.reprocess.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lpr.reprocess.put>[0]
            options: Parameters<typeof client.lpr.reprocess.put>[1]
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
    const mutationDefaults = getPutLprReprocessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutReindexMutationKey() {
  return ['reindex', '/reindex', 'PUT'] as const
}

export function getPutReindexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reindex.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reindex.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.reindex.put>[0]
      options?: Parameters<typeof client.reindex.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReindexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reindex.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.reindex.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reindex.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.reindex.put>[0]
            options?: Parameters<typeof client.reindex.put>[1]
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
    const mutationDefaults = getPutReindexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAudioTranscribeMutationKey() {
  return ['audio', '/audio/transcribe', 'PUT'] as const
}

export function getPutAudioTranscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.transcribe.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audio.transcribe.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audio.transcribe.put>[0]
      options?: Parameters<typeof client.audio.transcribe.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAudioTranscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audio.transcribe.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAudioTranscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.transcribe.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.audio.transcribe.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.audio.transcribe.put>[0]
            options?: Parameters<typeof client.audio.transcribe.put>[1]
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
    const mutationDefaults = getPutAudioTranscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClassificationNameDatasetQueryKey(
  params: Parameters<typeof client.classification>[0],
) {
  return ['classification', '/classification/{name}/dataset', params] as const
}

export function getClassificationNameDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classification>[0],
  options?: Parameters<ReturnType<typeof client.classification>['dataset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationNameDatasetQueryKey>
  >({
    queryKey: getClassificationNameDatasetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classification(params)
        .dataset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClassificationNameDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.classification>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationNameDatasetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classification>['dataset']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationNameDatasetQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getClassificationAttributesQueryKey(
  options?: Parameters<typeof client.classification.attributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classification', '/classification/attributes', keyArgs] as const
}

export function getClassificationAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.classification.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classification.attributes.get>>['error'], null>,
>(options?: Parameters<typeof client.classification.attributes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.classification.attributes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationAttributesQueryKey>
  >({
    queryKey: getClassificationAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classification.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClassificationAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.classification.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classification.attributes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.classification.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classification.attributes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassificationAttributesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getClassificationNameTrainQueryKey(
  params: Parameters<typeof client.classification>[0],
) {
  return ['classification', '/classification/{name}/train', params] as const
}

export function getClassificationNameTrainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classification>[0],
  options?: Parameters<ReturnType<typeof client.classification>['train']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassificationNameTrainQueryKey>
  >({
    queryKey: getClassificationNameTrainQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classification(params)
        .train.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClassificationNameTrain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.classification>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassificationNameTrainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classification>['train']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassificationNameTrainQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostClassificationNameTrainMutationKey() {
  return ['classification', '/classification/{name}/train', 'POST'] as const
}

export function getPostClassificationNameTrainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classification>['train']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.classification>['train']['post']>[0]
      options?: Parameters<ReturnType<typeof client.classification>['train']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationNameTrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classification(params).train.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationNameTrain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['train']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.classification>['train']['post']>[0]
            options?: Parameters<ReturnType<typeof client.classification>['train']['post']>[1]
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
    const mutationDefaults = getPostClassificationNameTrainMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClassificationNameDatasetCategoryDeleteMutationKey() {
  return ['classification', '/classification/{name}/dataset/{category}/delete', 'POST'] as const
}

export function getPostClassificationNameDatasetCategoryDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classification>[0],
  params2: Parameters<ReturnType<typeof client.classification>['dataset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationNameDatasetCategoryDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classification(params)
        .dataset(params2)
        .delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationNameDatasetCategoryDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  params2: () => Parameters<ReturnType<typeof client.classification>['dataset']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']
            >[1]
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
    const mutationDefaults = getPostClassificationNameDatasetCategoryDeleteMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClassificationNameDatasetCategoryReclassifyMutationKey() {
  return ['classification', '/classification/{name}/dataset/{category}/reclassify', 'POST'] as const
}

export function getPostClassificationNameDatasetCategoryReclassifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classification>[0],
  params2: Parameters<ReturnType<typeof client.classification>['dataset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationNameDatasetCategoryReclassifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classification(params)
        .dataset(params2)
        .reclassify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationNameDatasetCategoryReclassify<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  params2: () => Parameters<ReturnType<typeof client.classification>['dataset']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.classification>['dataset']
                >['reclassify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['reclassify']['post']
            >[1]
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
    const mutationDefaults = getPostClassificationNameDatasetCategoryReclassifyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutClassificationNameDatasetOldCategoryRenameMutationKey() {
  return ['classification', '/classification/{name}/dataset/{old_category}/rename', 'PUT'] as const
}

export function getPutClassificationNameDatasetOldCategoryRenameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classification>[0],
  params2: Parameters<ReturnType<typeof client.classification>['dataset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClassificationNameDatasetOldCategoryRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classification(params)
        .dataset(params2)
        .rename.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutClassificationNameDatasetOldCategoryRename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  params2: () => Parameters<ReturnType<typeof client.classification>['dataset']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']
            >[1]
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
    const mutationDefaults = getPutClassificationNameDatasetOldCategoryRenameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClassificationNameDatasetCategorizeMutationKey() {
  return ['classification', '/classification/{name}/dataset/categorize', 'POST'] as const
}

export function getPostClassificationNameDatasetCategorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.classification>['dataset']['categorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.classification>['dataset']['categorize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.classification>['dataset']['categorize']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.classification>['dataset']['categorize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationNameDatasetCategorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classification(params)
        .dataset.categorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationNameDatasetCategorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.classification>['dataset']['categorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.classification>['dataset']['categorize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.classification>['dataset']['categorize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.classification>['dataset']['categorize']['post']
            >[1]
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
    const mutationDefaults = getPostClassificationNameDatasetCategorizeMutationOptions<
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

export function getPostClassificationNameDatasetCategoryCreateMutationKey() {
  return ['classification', '/classification/{name}/dataset/{category}/create', 'POST'] as const
}

export function getPostClassificationNameDatasetCategoryCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classification>[0],
  params2: Parameters<ReturnType<typeof client.classification>['dataset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationNameDatasetCategoryCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classification(params)
        .dataset(params2)
        .create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationNameDatasetCategoryCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  params2: () => Parameters<ReturnType<typeof client.classification>['dataset']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']
            >[1]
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
    const mutationDefaults = getPostClassificationNameDatasetCategoryCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClassificationNameTrainDeleteMutationKey() {
  return ['classification', '/classification/{name}/train/delete', 'POST'] as const
}

export function getPostClassificationNameTrainDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.classification>['train']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classification>['train']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.classification>['train']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.classification>['train']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationNameTrainDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classification(params).train.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationNameTrainDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.classification>['train']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.classification>['train']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.classification>['train']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.classification>['train']['delete']['post']
            >[1]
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
    const mutationDefaults = getPostClassificationNameTrainDeleteMutationOptions<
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

export function getPostClassificationGenerateExamplesStateMutationKey() {
  return ['classification', '/classification/generate_examples/state', 'POST'] as const
}

export function getPostClassificationGenerateExamplesStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.classification.generate_examples.state.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.classification.generate_examples.state.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.classification.generate_examples.state.post>[0]
      options?: Parameters<typeof client.classification.generate_examples.state.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationGenerateExamplesStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classification.generate_examples.state.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationGenerateExamplesState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.classification.generate_examples.state.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.classification.generate_examples.state.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.classification.generate_examples.state.post>[0]
            options?: Parameters<typeof client.classification.generate_examples.state.post>[1]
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
    const mutationDefaults = getPostClassificationGenerateExamplesStateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClassificationGenerateExamplesObjectMutationKey() {
  return ['classification', '/classification/generate_examples/object', 'POST'] as const
}

export function getPostClassificationGenerateExamplesObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.classification.generate_examples.object.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.classification.generate_examples.object.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.classification.generate_examples.object.post>[0]
      options?: Parameters<typeof client.classification.generate_examples.object.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassificationGenerateExamplesObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classification.generate_examples.object.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostClassificationGenerateExamplesObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.classification.generate_examples.object.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.classification.generate_examples.object.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.classification.generate_examples.object.post>[0]
            options?: Parameters<typeof client.classification.generate_examples.object.post>[1]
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
    const mutationDefaults = getPostClassificationGenerateExamplesObjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteClassificationNameMutationKey() {
  return ['classification', '/classification/{name}', 'DELETE'] as const
}

export function getDeleteClassificationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classification>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.classification>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.classification>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClassificationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classification(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteClassificationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.classification>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.classification>['delete']>[1]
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
    const mutationDefaults = getDeleteClassificationNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReviewQueryKey(options?: Parameters<typeof client.review.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review', keyArgs] as const
}

export function getReviewQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.get>>['error'], null>,
>(options?: Parameters<typeof client.review.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewQueryKey>
  >({
    queryKey: getReviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.review.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReview<
  TData = Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.review.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReviewIdsQueryKey(options: Parameters<typeof client.review_ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review_ids', '/review_ids', keyArgs] as const
}

export function getReviewIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review_ids.get>>['error'], null>,
>(options: Parameters<typeof client.review_ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewIdsQueryKey>
  >({
    queryKey: getReviewIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.review_ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReviewIds<
  TData = Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review_ids.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReviewIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.review_ids.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReviewIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReviewSummaryQueryKey(
  options?: Parameters<typeof client.review.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/summary', keyArgs] as const
}

export function getReviewSummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.review.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewSummaryQueryKey>
  >({
    queryKey: getReviewSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.review.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReviewSummary<
  TData = Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReviewSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.review.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostReviewsViewedMutationKey() {
  return ['reviews', '/reviews/viewed', 'POST'] as const
}

export function getPostReviewsViewedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.viewed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.viewed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reviews.viewed.post>[0]
      options?: Parameters<typeof client.reviews.viewed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewsViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews.viewed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReviewsViewed<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.viewed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.viewed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.viewed.post>[0]
            options?: Parameters<typeof client.reviews.viewed.post>[1]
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
    const mutationDefaults = getPostReviewsViewedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReviewsDeleteMutationKey() {
  return ['reviews', '/reviews/delete', 'POST'] as const
}

export function getPostReviewsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reviews.delete.post>[0]
      options?: Parameters<typeof client.reviews.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReviewsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.delete.post>[0]
            options?: Parameters<typeof client.reviews.delete.post>[1]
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
    const mutationDefaults = getPostReviewsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReviewActivityMotionQueryKey(
  options?: Parameters<typeof client.review.activity.motion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/activity/motion', keyArgs] as const
}

export function getReviewActivityMotionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.review.activity.motion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.activity.motion.get>>['error'], null>,
>(options?: Parameters<typeof client.review.activity.motion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.review.activity.motion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewActivityMotionQueryKey>
  >({
    queryKey: getReviewActivityMotionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.review.activity.motion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReviewActivityMotion<
  TData = Extract<
    Awaited<ReturnType<typeof client.review.activity.motion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.activity.motion.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.review.activity.motion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReviewActivityMotionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.review.activity.motion.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewActivityMotionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReviewEventEventIdQueryKey(params: Parameters<typeof client.review.event>[0]) {
  return ['review', '/review/event/{event_id}', params] as const
}

export function getReviewEventEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.review.event>[0],
  options?: Parameters<ReturnType<typeof client.review.event>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReviewEventEventIdQueryKey>
  >({
    queryKey: getReviewEventEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.review
        .event(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReviewEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.review.event>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReviewEventEventIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review.event>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReviewEventEventIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getReviewReviewIdQueryKey(params: Parameters<typeof client.review>[0]) {
  return ['review', '/review/{review_id}', params] as const
}

export function getReviewReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.review>[0],
  options?: Parameters<ReturnType<typeof client.review>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewReviewIdQueryKey>
  >({
    queryKey: getReviewReviewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .review(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReviewReviewIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewReviewIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutReviewReviewIdRegenerateDescriptionMutationKey() {
  return ['review', '/review/{review_id}/regenerate_description', 'PUT'] as const
}

export function getPutReviewReviewIdRegenerateDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['regenerate_description']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.review>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review>['regenerate_description']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.review>['regenerate_description']['put']>[0]
      options?: Parameters<ReturnType<typeof client.review>['regenerate_description']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReviewReviewIdRegenerateDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.review(params).regenerate_description.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReviewReviewIdRegenerateDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['regenerate_description']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['regenerate_description']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.review>['regenerate_description']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.review>['regenerate_description']['put']
            >[1]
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
    const mutationDefaults = getPutReviewReviewIdRegenerateDescriptionMutationOptions<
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

export function getDeleteReviewReviewIdViewedMutationKey() {
  return ['review', '/review/{review_id}/viewed', 'DELETE'] as const
}

export function getDeleteReviewReviewIdViewedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['viewed']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.review>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review>['viewed']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.review>['viewed']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.review>['viewed']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReviewReviewIdViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.review(params).viewed.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReviewReviewIdViewed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['viewed']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['viewed']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.review>['viewed']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.review>['viewed']['delete']>[1]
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
    const mutationDefaults = getDeleteReviewReviewIdViewedMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReviewSummarizeStartStartTsEndEndTsMutationKey() {
  return ['review', '/review/summarize/start/{start_ts}/end/{end_ts}', 'POST'] as const
}

export function getPostReviewSummarizeStartStartTsEndEndTsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.review.summarize.start>[0],
  params2: Parameters<ReturnType<typeof client.review.summarize.start>['end']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewSummarizeStartStartTsEndEndTsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.review.summarize
        .start(params)
        .end(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReviewSummarizeStartStartTsEndEndTs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.review.summarize.start>[0],
  params2: () => Parameters<ReturnType<typeof client.review.summarize.start>['end']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']
            >[1]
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
    const mutationDefaults = getPostReviewSummarizeStartStartTsEndEndTsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConfigSchemaJsonQueryKey() {
  return ['config', '/config/schema.json'] as const
}

export function getConfigSchemaJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.config)['schema.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigSchemaJsonQueryKey>
  >({
    queryKey: getConfigSchemaJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config['schema.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigSchemaJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigSchemaJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.config)['schema.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigSchemaJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsQueryKey() {
  return ['stats', '/stats'] as const
}

export function getStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryKey>
  >({
    queryKey: getStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsHistoryQueryKey(options?: Parameters<typeof client.stats.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/history', keyArgs] as const
}

export function getStatsHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.history.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsHistoryQueryKey>
  >({
    queryKey: getStatsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsHistory<
  TData = Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.history.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatsHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGenaiModelsQueryKey() {
  return ['genai', '/genai/models'] as const
}

export function getGenaiModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genai.models.get>>['error'], null>,
>(options?: Parameters<typeof client.genai.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenaiModelsQueryKey>
  >({
    queryKey: getGenaiModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genai.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGenaiModels<
  TData = Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genai.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenaiModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genai.models.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenaiModelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGenaiRolesQueryKey() {
  return ['genai', '/genai/roles'] as const
}

export function getGenaiRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genai.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.genai.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenaiRolesQueryKey>
  >({
    queryKey: getGenaiRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genai.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGenaiRoles<
  TData = Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genai.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGenaiRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genai.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenaiRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGenaiProbeMutationKey() {
  return ['genai', '/genai/probe', 'POST'] as const
}

export function getPostGenaiProbeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.genai.probe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.genai.probe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.genai.probe.post>[0]
      options?: Parameters<typeof client.genai.probe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenaiProbeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.genai.probe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGenaiProbe<
  TError = Exclude<Awaited<ReturnType<typeof client.genai.probe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.genai.probe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.genai.probe.post>[0]
            options?: Parameters<typeof client.genai.probe.post>[1]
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
    const mutationDefaults = getPostGenaiProbeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProfilesQueryKey() {
  return ['profiles', '/profiles'] as const
}

export function getProfilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfilesQueryKey>
  >({
    queryKey: getProfilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProfileActiveQueryKey() {
  return ['profile', '/profile/active'] as const
}

export function getProfileActiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.active.get>>['error'], null>,
>(options?: Parameters<typeof client.profile.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfileActiveQueryKey>
  >({
    queryKey: getProfileActiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profile.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProfileActive<
  TData = Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProfileActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProfileActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFfmpegPresetsQueryKey() {
  return ['ffmpeg', '/ffmpeg/presets'] as const
}

export function getFfmpegPresetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>['error'], null>,
>(options?: Parameters<typeof client.ffmpeg.presets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFfmpegPresetsQueryKey>
  >({
    queryKey: getFfmpegPresetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ffmpeg.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFfmpegPresets<
  TData = Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFfmpegPresetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ffmpeg.presets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFfmpegPresetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConfigRawPathsQueryKey() {
  return ['config', '/config/raw_paths'] as const
}

export function getConfigRawPathsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.raw_paths.get>>['error'], null>,
>(options?: Parameters<typeof client.config.raw_paths.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigRawPathsQueryKey>
  >({
    queryKey: getConfigRawPathsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.raw_paths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigRawPaths<
  TData = Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.raw_paths.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigRawPathsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.raw_paths.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigRawPathsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getConfigRawQueryKey() {
  return ['config', '/config/raw'] as const
}

export function getConfigRawQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.raw.get>>['error'], null>,
>(options?: Parameters<typeof client.config.raw.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigRawQueryKey>
  >({
    queryKey: getConfigRawQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfigRaw<
  TData = Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.raw.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigRawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.raw.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigRawQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostConfigSaveMutationKey() {
  return ['config', '/config/save', 'POST'] as const
}

export function getPostConfigSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.save.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.save.post>[0]
      options: Parameters<typeof client.config.save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConfigSave<
  TError = Exclude<Awaited<ReturnType<typeof client.config.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.save.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.save.post>[0]
            options: Parameters<typeof client.config.save.post>[1]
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
    const mutationDefaults = getPostConfigSaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutConfigSetMutationKey() {
  return ['config', '/config/set', 'PUT'] as const
}

export function getPutConfigSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.set.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.set.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.set.put>[0]
      options?: Parameters<typeof client.config.set.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.set.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutConfigSet<
  TError = Exclude<Awaited<ReturnType<typeof client.config.set.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.set.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.set.put>[0]
            options?: Parameters<typeof client.config.set.put>[1]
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
    const mutationDefaults = getPutConfigSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVainfoQueryKey() {
  return ['vainfo', '/vainfo'] as const
}

export function getVainfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vainfo.get>>['error'], null>,
>(options?: Parameters<typeof client.vainfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVainfoQueryKey>
  >({
    queryKey: getVainfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vainfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVainfo<
  TData = Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vainfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVainfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vainfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVainfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNvinfoQueryKey() {
  return ['nvinfo', '/nvinfo'] as const
}

export function getNvinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nvinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.nvinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNvinfoQueryKey>
  >({
    queryKey: getNvinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nvinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNvinfo<
  TData = Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nvinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNvinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nvinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNvinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLogsServiceQueryKey(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/{service}', params, keyArgs] as const
}

export function getLogsServiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsServiceQueryKey>
  >({
    queryKey: getLogsServiceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLogsService<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.logs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLogsServiceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogsServiceQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRestartMutationKey() {
  return ['restart', '/restart', 'POST'] as const
}

export function getPostRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restart.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.restart.post>[0]
      options?: Parameters<typeof client.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restart.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.restart.post>[0]
            options?: Parameters<typeof client.restart.post>[1]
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
    const mutationDefaults = getPostRestartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMediaSyncMutationKey() {
  return ['media', '/media/sync', 'POST'] as const
}

export function getPostMediaSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.media.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.media.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.media.sync.post>[0]
      options?: Parameters<typeof client.media.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.media.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMediaSync<
  TError = Exclude<Awaited<ReturnType<typeof client.media.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.media.sync.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.media.sync.post>[0]
            options?: Parameters<typeof client.media.sync.post>[1]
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
    const mutationDefaults = getPostMediaSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMediaSyncCurrentQueryKey() {
  return ['media', '/media/sync/current'] as const
}

export function getMediaSyncCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.media.sync.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.sync.current.get>>['error'], null>,
>(options?: Parameters<typeof client.media.sync.current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.media.sync.current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMediaSyncCurrentQueryKey>
  >({
    queryKey: getMediaSyncCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media.sync.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMediaSyncCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.media.sync.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.sync.current.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.media.sync.current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMediaSyncCurrentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.sync.current.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMediaSyncCurrentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMediaSyncStatusJobIdQueryKey(
  params: Parameters<typeof client.media.sync.status>[0],
) {
  return ['media', '/media/sync/status/{job_id}', params] as const
}

export function getMediaSyncStatusJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.media.sync.status>[0],
  options?: Parameters<ReturnType<typeof client.media.sync.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaSyncStatusJobIdQueryKey>
  >({
    queryKey: getMediaSyncStatusJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.media.sync
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMediaSyncStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.media.sync.status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMediaSyncStatusJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media.sync.status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMediaSyncStatusJobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLabelsQueryKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels', keyArgs] as const
}

export function getLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsQueryKey>
  >({
    queryKey: getLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSubLabelsQueryKey(options?: Parameters<typeof client.sub_labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_labels', '/sub_labels', keyArgs] as const
}

export function getSubLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub_labels.get>>['error'], null>,
>(options?: Parameters<typeof client.sub_labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubLabelsQueryKey>
  >({
    queryKey: getSubLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sub_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSubLabels<
  TData = Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub_labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSubLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sub_labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCategorizedObjectNamesQueryKey(
  options?: Parameters<typeof client.categorized_object_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categorized_object_names', '/categorized_object_names', keyArgs] as const
}

export function getCategorizedObjectNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.categorized_object_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categorized_object_names.get>>['error'], null>,
>(options?: Parameters<typeof client.categorized_object_names.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.categorized_object_names.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategorizedObjectNamesQueryKey>
  >({
    queryKey: getCategorizedObjectNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categorized_object_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCategorizedObjectNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.categorized_object_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categorized_object_names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.categorized_object_names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCategorizedObjectNamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categorized_object_names.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategorizedObjectNamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAudioLabelsQueryKey() {
  return ['audio_labels', '/audio_labels'] as const
}

export function getAudioLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audio_labels.get>>['error'], null>,
>(options?: Parameters<typeof client.audio_labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAudioLabelsQueryKey>
  >({
    queryKey: getAudioLabelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audio_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAudioLabels<
  TData = Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audio_labels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAudioLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audio_labels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAudioLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlusModelsQueryKey(options?: Parameters<typeof client.plus.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plus', '/plus/models', keyArgs] as const
}

export function getPlusModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus.models.get>>['error'], null>,
>(options?: Parameters<typeof client.plus.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlusModelsQueryKey>
  >({
    queryKey: getPlusModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plus.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlusModels<
  TData = Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlusModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plus.models.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlusModelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPlusValidateMutationKey() {
  return ['plus', '/plus/validate', 'POST'] as const
}

export function getPostPlusValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.plus.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.plus.validate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.plus.validate.post>[0]
      options?: Parameters<typeof client.plus.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlusValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.plus.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPlusValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.plus.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.plus.validate.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.plus.validate.post>[0]
            options?: Parameters<typeof client.plus.validate.post>[1]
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
    const mutationDefaults = getPostPlusValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecognizedLicensePlatesQueryKey(
  options?: Parameters<typeof client.recognized_license_plates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recognized_license_plates', '/recognized_license_plates', keyArgs] as const
}

export function getRecognizedLicensePlatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recognized_license_plates.get>>['error'], null>,
>(options?: Parameters<typeof client.recognized_license_plates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecognizedLicensePlatesQueryKey>
  >({
    queryKey: getRecognizedLicensePlatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recognized_license_plates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecognizedLicensePlates<
  TData = Extract<
    Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recognized_license_plates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecognizedLicensePlatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recognized_license_plates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecognizedLicensePlatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTimelineQueryKey(options?: Parameters<typeof client.timeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline', keyArgs] as const
}

export function getTimelineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.get>>['error'], null>,
>(options?: Parameters<typeof client.timeline.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineQueryKey>
  >({
    queryKey: getTimelineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimelineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTimelineHourlyQueryKey(
  options?: Parameters<typeof client.timeline.hourly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline/hourly', keyArgs] as const
}

export function getTimelineHourlyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.hourly.get>>['error'], null>,
>(options?: Parameters<typeof client.timeline.hourly.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimelineHourlyQueryKey>
  >({
    queryKey: getTimelineHourlyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timeline.hourly.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimelineHourly<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.hourly.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimelineHourlyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.hourly.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimelineHourlyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPreviewCameraNameStartStartTsEndEndTsQueryKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0],
) {
  return [
    'preview',
    '/preview/{camera_name}/start/{start_ts}/end/{end_ts}',
    params,
    params2,
    params3,
  ] as const
}

export function getPreviewCameraNameStartStartTsEndEndTsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewCameraNameStartStartTsEndEndTsQueryKey>
  >({
    queryKey: getPreviewCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        .start(params2)
        .end(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreviewCameraNameStartStartTsEndEndTs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preview>[0],
  params2: () => Parameters<ReturnType<typeof client.preview>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreviewCameraNameStartStartTsEndEndTsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreviewCameraNameStartStartTsEndEndTsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreviewYearMonthDayHourCameraNameTzNameQueryKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.preview>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>[0],
  params5: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>[0],
) {
  return [
    'preview',
    '/preview/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getPreviewYearMonthDayHourCameraNameTzNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.preview>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>[0],
  params5: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewYearMonthDayHourCameraNameTzNameQueryKey>
  >({
    queryKey: getPreviewYearMonthDayHourCameraNameTzNameQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreviewYearMonthDayHourCameraNameTzName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preview>[0],
  params2: () => Parameters<ReturnType<typeof client.preview>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.preview>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreviewYearMonthDayHourCameraNameTzNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreviewYearMonthDayHourCameraNameTzNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0],
) {
  return [
    'preview',
    '/preview/{camera_name}/start/{start_ts}/end/{end_ts}/frames',
    params,
    params2,
    params3,
  ] as const
}

export function getPreviewCameraNameStartStartTsEndEndTsFramesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  params2: Parameters<ReturnType<typeof client.preview>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey>
  >({
    queryKey: getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        .start(params2)
        .end(params3)
        .frames.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreviewCameraNameStartStartTsEndEndTsFrames<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preview>[0],
  params2: () => Parameters<ReturnType<typeof client.preview>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.preview>['start']>['end']
                >['frames']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreviewCameraNameStartStartTsEndEndTsFramesQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getNotificationsPubkeyQueryKey() {
  return ['notifications', '/notifications/pubkey'] as const
}

export function getNotificationsPubkeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.pubkey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.pubkey.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.pubkey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.pubkey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsPubkeyQueryKey>
  >({
    queryKey: getNotificationsPubkeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.pubkey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsPubkey<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.pubkey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.pubkey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.pubkey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsPubkeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.pubkey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsPubkeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostNotificationsRegisterMutationKey() {
  return ['notifications', '/notifications/register', 'POST'] as const
}

export function getPostNotificationsRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.register.post>[0]
      options?: Parameters<typeof client.notifications.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.register.post>[0]
            options?: Parameters<typeof client.notifications.register.post>[1]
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
    const mutationDefaults = getPostNotificationsRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExportsQueryKey(options?: Parameters<typeof client.exports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports', keyArgs] as const
}

export function getExportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(options?: Parameters<typeof client.exports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsQueryKey>
  >({
    queryKey: getExportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExports<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCasesQueryKey() {
  return ['cases', '/cases'] as const
}

export function getCasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cases.get>>['error'], null>,
>(options?: Parameters<typeof client.cases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCasesQueryKey>
  >({
    queryKey: getCasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCases<
  TData = Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cases.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cases.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCasesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCasesMutationKey() {
  return ['cases', '/cases', 'POST'] as const
}

export function getPostCasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cases.post>[0]
      options?: Parameters<typeof client.cases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCases<
  TError = Exclude<Awaited<ReturnType<typeof client.cases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cases.post>[0]
            options?: Parameters<typeof client.cases.post>[1]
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
    const mutationDefaults = getPostCasesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCasesCaseIdQueryKey(params: Parameters<typeof client.cases>[0]) {
  return ['cases', '/cases/{case_id}', params] as const
}

export function getCasesCaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cases>[0],
  options?: Parameters<ReturnType<typeof client.cases>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCasesCaseIdQueryKey>
  >({
    queryKey: getCasesCaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCasesCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cases>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCasesCaseIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cases>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCasesCaseIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteCasesCaseIdMutationKey() {
  return ['cases', '/cases/{case_id}', 'DELETE'] as const
}

export function getDeleteCasesCaseIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCasesCaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCasesCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.cases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cases>['delete']>[1]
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
    const mutationDefaults = getDeleteCasesCaseIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchCasesCaseIdMutationKey() {
  return ['cases', '/cases/{case_id}', 'PATCH'] as const
}

export function getPatchCasesCaseIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cases>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cases>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cases>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.cases>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCasesCaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cases(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCasesCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.cases>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.cases>['patch']>[1]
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
    const mutationDefaults = getPatchCasesCaseIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCasesCaseIdDownloadQueryKey(params: Parameters<typeof client.cases>[0]) {
  return ['cases', '/cases/{case_id}/download', params] as const
}

export function getCasesCaseIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cases>[0],
  options?: Parameters<ReturnType<typeof client.cases>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCasesCaseIdDownloadQueryKey>
  >({
    queryKey: getCasesCaseIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cases(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCasesCaseIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.cases>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCasesCaseIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cases>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCasesCaseIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getJobsExportQueryKey() {
  return ['jobs', '/jobs/export'] as const
}

export function getJobsExportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.export.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsExportQueryKey>
  >({
    queryKey: getJobsExportQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobsExport<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobsExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobsExportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getJobsExportExportIdQueryKey(params: Parameters<typeof client.jobs.export>[0]) {
  return ['jobs', '/jobs/export/{export_id}', params] as const
}

export function getJobsExportExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs.export>[0],
  options?: Parameters<ReturnType<typeof client.jobs.export>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsExportExportIdQueryKey>
  >({
    queryKey: getJobsExportExportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs
        .export(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJobsExportExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jobs.export>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJobsExportExportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs.export>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJobsExportExportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostExportsBatchMutationKey() {
  return ['exports', '/exports/batch', 'POST'] as const
}

export function getPostExportsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.batch.post>[0]
      options?: Parameters<typeof client.exports.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.batch.post>[0]
            options?: Parameters<typeof client.exports.batch.post>[1]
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
    const mutationDefaults = getPostExportsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportCameraNameStartStartTimeEndEndTimeMutationKey() {
  return ['export', '/export/{camera_name}/start/{start_time}/end/{end_time}', 'POST'] as const
}

export function getPostExportCameraNameStartStartTimeEndEndTimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.export>[0],
  params2: Parameters<ReturnType<typeof client.export>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.export>['start']>['end']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportCameraNameStartStartTimeEndEndTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .export(params)
        .start(params2)
        .end(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportCameraNameStartStartTimeEndEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.export>[0],
  params2: () => Parameters<ReturnType<typeof client.export>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.export>['start']>['end']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']
            >[1]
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
    const mutationDefaults = getPostExportCameraNameStartStartTimeEndEndTimeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchExportEventIdRenameMutationKey() {
  return ['export', '/export/{event_id}/rename', 'PATCH'] as const
}

export function getPatchExportEventIdRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export>['rename']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.export>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.export>['rename']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.export>['rename']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.export>['rename']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExportEventIdRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export(params).rename.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchExportEventIdRename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export>['rename']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.export>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.export>['rename']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.export>['rename']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.export>['rename']['patch']>[1]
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
    const mutationDefaults = getPatchExportEventIdRenameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportCustomCameraNameStartStartTimeEndEndTimeMutationKey() {
  return [
    'export',
    '/export/custom/{camera_name}/start/{start_time}/end/{end_time}',
    'POST',
  ] as const
}

export function getPostExportCustomCameraNameStartStartTimeEndEndTimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.export.custom>[0],
  params2: Parameters<ReturnType<typeof client.export.custom>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportCustomCameraNameStartStartTimeEndEndTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.export
        .custom(params)
        .start(params2)
        .end(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportCustomCameraNameStartStartTimeEndEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.export.custom>[0],
  params2: () => Parameters<ReturnType<typeof client.export.custom>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.export.custom>['start']>['end']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.export.custom>['start']>['end']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.export.custom>['start']>['end']
              >['post']
            >[1]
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
    const mutationDefaults = getPostExportCustomCameraNameStartStartTimeEndEndTimeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExportsExportIdQueryKey(params: Parameters<typeof client.exports>[0]) {
  return ['exports', '/exports/{export_id}', params] as const
}

export function getExportsExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsExportIdQueryKey>
  >({
    queryKey: getExportsExportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.exports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExportsExportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExportsExportIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostExportsDeleteMutationKey() {
  return ['exports', '/exports/delete', 'POST'] as const
}

export function getPostExportsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.delete.post>[0]
      options?: Parameters<typeof client.exports.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.delete.post>[0]
            options?: Parameters<typeof client.exports.delete.post>[1]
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
    const mutationDefaults = getPostExportsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsReassignMutationKey() {
  return ['exports', '/exports/reassign', 'POST'] as const
}

export function getPostExportsReassignMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.reassign.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.reassign.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.reassign.post>[0]
      options?: Parameters<typeof client.exports.reassign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsReassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.reassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsReassign<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.reassign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.exports.reassign.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.exports.reassign.post>[0]
            options?: Parameters<typeof client.exports.reassign.post>[1]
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
    const mutationDefaults = getPostExportsReassignMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHardwareProbeQueryKey(
  options?: Parameters<typeof client.hardware.probe.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/probe', keyArgs] as const
}

export function getHardwareProbeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.probe.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.probe.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareProbeQueryKey>
  >({
    queryKey: getHardwareProbeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.probe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareProbe<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.probe.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareProbeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.probe.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareProbeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareHwaccelQueryKey(
  options?: Parameters<typeof client.hardware.hwaccel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/hwaccel', keyArgs] as const
}

export function getHardwareHwaccelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.hwaccel.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareHwaccelQueryKey>
  >({
    queryKey: getHardwareHwaccelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.hwaccel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareHwaccel<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareHwaccelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.hwaccel.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareHwaccelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNoticesQueryKey(options?: Parameters<typeof client.notices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notices', '/notices', keyArgs] as const
}

export function getNoticesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.get>>['error'], null>,
>(options?: Parameters<typeof client.notices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNoticesQueryKey>
  >({
    queryKey: getNoticesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotices<
  TData = Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNoticesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNoticesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNoticesStatsQueryKey() {
  return ['notices', '/notices/stats'] as const
}

export function getNoticesStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.notices.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNoticesStatsQueryKey>
  >({
    queryKey: getNoticesStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notices.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNoticesStats<
  TData = Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNoticesStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notices.stats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNoticesStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNoticesMutedChecksQueryKey() {
  return ['notices', '/notices/muted_checks'] as const
}

export function getNoticesMutedChecksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notices.muted_checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.muted_checks.get>>['error'], null>,
>(options?: Parameters<typeof client.notices.muted_checks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notices.muted_checks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNoticesMutedChecksQueryKey>
  >({
    queryKey: getNoticesMutedChecksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notices.muted_checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNoticesMutedChecks<
  TData = Extract<
    Awaited<ReturnType<typeof client.notices.muted_checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.muted_checks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.notices.muted_checks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNoticesMutedChecksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notices.muted_checks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNoticesMutedChecksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteNoticesHiddenMutationKey() {
  return ['notices', '/notices/hidden', 'DELETE'] as const
}

export function getDeleteNoticesHiddenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notices.hidden.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notices.hidden.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.notices.hidden.delete>[0]
      options?: Parameters<typeof client.notices.hidden.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNoticesHiddenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notices.hidden.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNoticesHidden<
  TError = Exclude<Awaited<ReturnType<typeof client.notices.hidden.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notices.hidden.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.notices.hidden.delete>[0]
            options?: Parameters<typeof client.notices.hidden.delete>[1]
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
    const mutationDefaults = getDeleteNoticesHiddenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNoticesNoticeIdAcknowledgeMutationKey() {
  return ['notices', '/notices/{notice_id}/acknowledge', 'POST'] as const
}

export function getPostNoticesNoticeIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['acknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notices>['acknowledge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notices>['acknowledge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.notices>['acknowledge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNoticesNoticeIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notices(params).acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNoticesNoticeIdAcknowledge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['acknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notices>['acknowledge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notices>['acknowledge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.notices>['acknowledge']['post']>[1]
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
    const mutationDefaults = getPostNoticesNoticeIdAcknowledgeMutationOptions<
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

export function getPostNoticesNoticeIdMuteMutationKey() {
  return ['notices', '/notices/{notice_id}/mute', 'POST'] as const
}

export function getPostNoticesNoticeIdMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notices>['mute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notices>['mute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.notices>['mute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNoticesNoticeIdMuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notices(params).mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNoticesNoticeIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notices>['mute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notices>['mute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.notices>['mute']['post']>[1]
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
    const mutationDefaults = getPostNoticesNoticeIdMuteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteNoticesNoticeIdHiddenMutationKey() {
  return ['notices', '/notices/{notice_id}/hidden', 'DELETE'] as const
}

export function getDeleteNoticesNoticeIdHiddenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['hidden']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notices>['hidden']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notices>['hidden']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notices>['hidden']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNoticesNoticeIdHiddenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notices(params).hidden.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNoticesNoticeIdHidden<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['hidden']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notices>['hidden']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notices>['hidden']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notices>['hidden']['delete']>[1]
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
    const mutationDefaults = getDeleteNoticesNoticeIdHiddenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsExploreQueryKey(
  options?: Parameters<typeof client.events.explore.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/explore', keyArgs] as const
}

export function getEventsExploreQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.explore.get>>['error'], null>,
>(options?: Parameters<typeof client.events.explore.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsExploreQueryKey>
  >({
    queryKey: getEventsExploreQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.explore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsExplore<
  TData = Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.explore.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsExploreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.explore.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsExploreQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventIdsQueryKey(options: Parameters<typeof client.event_ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event_ids', '/event_ids', keyArgs] as const
}

export function getEventIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_ids.get>>['error'], null>,
>(options: Parameters<typeof client.event_ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventIdsQueryKey>
  >({
    queryKey: getEventIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.event_ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventIds<
  TData = Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_ids.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event_ids.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEventIdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsSearchQueryKey(options?: Parameters<typeof client.events.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/search', keyArgs] as const
}

export function getEventsSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.search.get>>['error'], null>,
>(options?: Parameters<typeof client.events.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsSearchQueryKey>
  >({
    queryKey: getEventsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsSummaryQueryKey(
  options?: Parameters<typeof client.events.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/summary', keyArgs] as const
}

export function getEventsSummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.events.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsSummaryQueryKey>
  >({
    queryKey: getEventsSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsEventIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{event_id}', params] as const
}

export function getEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdQueryKey>
  >({
    queryKey: getEventsEventIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsEventIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteEventsEventIdMutationKey() {
  return ['events', '/events/{event_id}', 'DELETE'] as const
}

export function getDeleteEventsEventIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.events>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventsEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.events>['delete']>[1]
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
    const mutationDefaults = getDeleteEventsEventIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventsEventIdPlusMutationKey() {
  return ['events', '/events/{event_id}/plus', 'POST'] as const
}

export function getPostEventsEventIdPlusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['plus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['plus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['plus']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['plus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEventIdPlusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).plus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsEventIdPlus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['plus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['plus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events>['plus']['post']>[0]
            options?: Parameters<ReturnType<typeof client.events>['plus']['post']>[1]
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
    const mutationDefaults = getPostEventsEventIdPlusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutEventsEventIdFalsePositiveMutationKey() {
  return ['events', '/events/{event_id}/false_positive', 'PUT'] as const
}

export function getPutEventsEventIdFalsePositiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['false_positive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['false_positive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['false_positive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.events>['false_positive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsEventIdFalsePositiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).false_positive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEventsEventIdFalsePositive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['false_positive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['false_positive']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events>['false_positive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.events>['false_positive']['put']>[1]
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
    const mutationDefaults = getPutEventsEventIdFalsePositiveMutationOptions<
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

export function getPostEventsEventIdSubLabelMutationKey() {
  return ['events', '/events/{event_id}/sub_label', 'POST'] as const
}

export function getPostEventsEventIdSubLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['sub_label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['sub_label']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['sub_label']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['sub_label']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEventIdSubLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).sub_label.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsEventIdSubLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['sub_label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['sub_label']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events>['sub_label']['post']>[0]
            options?: Parameters<ReturnType<typeof client.events>['sub_label']['post']>[1]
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
    const mutationDefaults = getPostEventsEventIdSubLabelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventsEventIdRecognizedLicensePlateMutationKey() {
  return ['events', '/events/{event_id}/recognized_license_plate', 'POST'] as const
}

export function getPostEventsEventIdRecognizedLicensePlateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.events>['recognized_license_plate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['recognized_license_plate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['recognized_license_plate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['recognized_license_plate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEventIdRecognizedLicensePlateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .events(params)
        .recognized_license_plate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsEventIdRecognizedLicensePlate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.events>['recognized_license_plate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.events>['recognized_license_plate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.events>['recognized_license_plate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.events>['recognized_license_plate']['post']
            >[1]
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
    const mutationDefaults = getPostEventsEventIdRecognizedLicensePlateMutationOptions<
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

export function getPostEventsEventIdAttributesMutationKey() {
  return ['events', '/events/{event_id}/attributes', 'POST'] as const
}

export function getPostEventsEventIdAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['attributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['attributes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['attributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEventIdAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsEventIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['attributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events>['attributes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.events>['attributes']['post']>[1]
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
    const mutationDefaults = getPostEventsEventIdAttributesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventsEventIdDescriptionMutationKey() {
  return ['events', '/events/{event_id}/description', 'POST'] as const
}

export function getPostEventsEventIdDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['description']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['description']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['description']['post']>[0]
      options?: Parameters<ReturnType<typeof client.events>['description']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEventIdDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).description.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsEventIdDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['description']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['description']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events>['description']['post']>[0]
            options?: Parameters<ReturnType<typeof client.events>['description']['post']>[1]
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
    const mutationDefaults = getPostEventsEventIdDescriptionMutationOptions<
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

export function getPutEventsEventIdDescriptionRegenerateMutationKey() {
  return ['events', '/events/{event_id}/description/regenerate', 'PUT'] as const
}

export function getPutEventsEventIdDescriptionRegenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.events>['description']['regenerate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['description']['regenerate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events>['description']['regenerate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.events>['description']['regenerate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsEventIdDescriptionRegenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).description.regenerate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEventsEventIdDescriptionRegenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.events>['description']['regenerate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.events>['description']['regenerate']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.events>['description']['regenerate']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.events>['description']['regenerate']['put']
            >[1]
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
    const mutationDefaults = getPutEventsEventIdDescriptionRegenerateMutationOptions<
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

export function getPostDescriptionGenerateMutationKey() {
  return ['description', '/description/generate', 'POST'] as const
}

export function getPostDescriptionGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.description.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.description.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.description.generate.post>[0]
      options?: Parameters<typeof client.description.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescriptionGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.description.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescriptionGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.description.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.description.generate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.description.generate.post>[0]
            options?: Parameters<typeof client.description.generate.post>[1]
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
    const mutationDefaults = getPostDescriptionGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEventsIndexMutationKey() {
  return ['events', '/events/', 'DELETE'] as const
}

export function getDeleteEventsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.delete>[0]
      options?: Parameters<typeof client.events.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.delete>[0]
            options?: Parameters<typeof client.events.delete>[1]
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
    const mutationDefaults = getDeleteEventsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventsCameraNameLabelCreateMutationKey() {
  return ['events', '/events/{camera_name}/{label}/create', 'POST'] as const
}

export function getPostEventsCameraNameLabelCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.events>>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.events>[0],
  params2: Parameters<ReturnType<typeof client.events>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.events>>['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.events>>['create']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.events>>['create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsCameraNameLabelCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params)(params2).create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsCameraNameLabelCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.events>>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  params2: () => Parameters<ReturnType<typeof client.events>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.events>>['create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.events>>['create']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.events>>['create']['post']>[1]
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
    const mutationDefaults = getPostEventsCameraNameLabelCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutEventsEventIdEndMutationKey() {
  return ['events', '/events/{event_id}/end', 'PUT'] as const
}

export function getPutEventsEventIdEndMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['end']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['end']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events>['end']['put']>[0]
      options?: Parameters<ReturnType<typeof client.events>['end']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsEventIdEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events(params).end.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEventsEventIdEnd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['end']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['end']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events>['end']['put']>[0]
            options?: Parameters<ReturnType<typeof client.events>['end']['put']>[1]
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
    const mutationDefaults = getPutEventsEventIdEndMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTriggerEmbeddingMutationKey() {
  return ['trigger', '/trigger/embedding', 'POST'] as const
}

export function getPostTriggerEmbeddingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.trigger.embedding.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.trigger.embedding.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.trigger.embedding.post>[0]
      options: Parameters<typeof client.trigger.embedding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTriggerEmbeddingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trigger.embedding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTriggerEmbedding<
  TError = Exclude<Awaited<ReturnType<typeof client.trigger.embedding.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.trigger.embedding.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.trigger.embedding.post>[0]
            options: Parameters<typeof client.trigger.embedding.post>[1]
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
    const mutationDefaults = getPostTriggerEmbeddingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTriggerEmbeddingCameraNameNameMutationKey() {
  return ['trigger', '/trigger/embedding/{camera_name}/{name}', 'PUT'] as const
}

export function getPutTriggerEmbeddingCameraNameNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.trigger.embedding>[0],
  params2: Parameters<ReturnType<typeof client.trigger.embedding>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTriggerEmbeddingCameraNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trigger.embedding(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTriggerEmbeddingCameraNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.trigger.embedding>[0],
  params2: () => Parameters<ReturnType<typeof client.trigger.embedding>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>[1]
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
    const mutationDefaults = getPutTriggerEmbeddingCameraNameNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTriggerEmbeddingCameraNameNameMutationKey() {
  return ['trigger', '/trigger/embedding/{camera_name}/{name}', 'DELETE'] as const
}

export function getDeleteTriggerEmbeddingCameraNameNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.trigger.embedding>[0],
  params2: Parameters<ReturnType<typeof client.trigger.embedding>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTriggerEmbeddingCameraNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trigger.embedding(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTriggerEmbeddingCameraNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.trigger.embedding>[0],
  params2: () => Parameters<ReturnType<typeof client.trigger.embedding>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']
            >[1]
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
    const mutationDefaults = getDeleteTriggerEmbeddingCameraNameNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTriggersStatusCameraNameQueryKey(
  params: Parameters<typeof client.triggers.status>[0],
) {
  return ['triggers', '/triggers/status/{camera_name}', params] as const
}

export function getTriggersStatusCameraNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.triggers.status>[0],
  options?: Parameters<ReturnType<typeof client.triggers.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTriggersStatusCameraNameQueryKey>
  >({
    queryKey: getTriggersStatusCameraNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.triggers
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTriggersStatusCameraName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.triggers.status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTriggersStatusCameraNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.triggers.status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTriggersStatusCameraNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}', params, keyArgs] as const
}

export function getCameraNameQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameQueryKey>
  >({
    queryKey: getCameraNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraName<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCameraNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCameraNamePtzInfoQueryKey(params: Parameters<typeof client>[0]) {
  return ['{camera_name}', '/{camera_name}/ptz/info', params] as const
}

export function getCameraNamePtzInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['ptz']['info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNamePtzInfoQueryKey>
  >({
    queryKey: getCameraNamePtzInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).ptz.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNamePtzInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNamePtzInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['ptz']['info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCameraNamePtzInfoQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostCameraNamePlusFrameTimeMutationKey() {
  return ['{camera_name}', '/{camera_name}/plus/{frame_time}', 'POST'] as const
}

export function getPostCameraNamePlusFrameTimeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['plus']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>['plus']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['plus']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['plus']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['plus']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCameraNamePlusFrameTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).plus(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCameraNamePlusFrameTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['plus']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['plus']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['plus']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['plus']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['plus']>['post']>[1]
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
    const mutationDefaults = getPostCameraNamePlusFrameTimeMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCameraNameStartStartTsEndEndTsClipMp4QueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
) {
  return [
    '{camera_name}',
    '/{camera_name}/start/{start_ts}/end/{end_ts}/clip.mp4',
    params,
    params2,
    params3,
  ] as const
}

export function getCameraNameStartStartTsEndEndTsClipMp4QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameStartStartTsEndEndTsClipMp4QueryKey>
  >({
    queryKey: getCameraNameStartStartTsEndEndTsClipMp4QueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .start(params2)
        .end(params3)
        ['clip.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameStartStartTsEndEndTsClipMp4<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameStartStartTsEndEndTsClipMp4QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameStartStartTsEndEndTsClipMp4QueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVodCameraNameStartStartTsEndEndTsQueryKey(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vod',
    '/vod/{camera_name}/start/{start_ts}/end/{end_ts}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVodCameraNameStartStartTsEndEndTsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVodCameraNameStartStartTsEndEndTsQueryKey>
  >({
    queryKey: getVodCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vod(params)
        .start(params2)
        .end(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVodCameraNameStartStartTsEndEndTs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vod>[0],
  params2: () => Parameters<ReturnType<typeof client.vod>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vod>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVodCameraNameStartStartTsEndEndTsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVodCameraNameStartStartTsEndEndTsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVodYearMonthDayHourCameraNameQueryKey(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0],
) {
  return [
    'vod',
    '/vod/{year_month}/{day}/{hour}/{camera_name}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getVodYearMonthDayHourCameraNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVodYearMonthDayHourCameraNameQueryKey>
  >({
    queryKey: getVodYearMonthDayHourCameraNameQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vod(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVodYearMonthDayHourCameraName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vod>[0],
  params2: () => Parameters<ReturnType<typeof client.vod>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vod>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVodYearMonthDayHourCameraNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVodYearMonthDayHourCameraNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVodYearMonthDayHourCameraNameTzNameQueryKey(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0],
  params5: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>[0],
) {
  return [
    'vod',
    '/vod/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getVodYearMonthDayHourCameraNameTzNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0],
  params5: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVodYearMonthDayHourCameraNameTzNameQueryKey>
  >({
    queryKey: getVodYearMonthDayHourCameraNameTzNameQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vod(params)(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVodYearMonthDayHourCameraNameTzName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vod>[0],
  params2: () => Parameters<ReturnType<typeof client.vod>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vod>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0],
  params5: () => Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVodYearMonthDayHourCameraNameTzNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVodYearMonthDayHourCameraNameTzNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVodEventEventIdQueryKey(
  params: Parameters<typeof client.vod.event>[0],
  options?: Parameters<ReturnType<typeof client.vod.event>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vod', '/vod/event/{event_id}', params, keyArgs] as const
}

export function getVodEventEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vod.event>[0],
  options?: Parameters<ReturnType<typeof client.vod.event>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVodEventEventIdQueryKey>
  >({
    queryKey: getVodEventEventIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vod
        .event(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVodEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.vod.event>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVodEventEventIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vod.event>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVodEventEventIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getVodClipCameraNameStartStartTsEndEndTsQueryKey(
  params: Parameters<typeof client.vod.clip>[0],
  params2: Parameters<ReturnType<typeof client.vod.clip>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>[0],
) {
  return [
    'vod',
    '/vod/clip/{camera_name}/start/{start_ts}/end/{end_ts}',
    params,
    params2,
    params3,
  ] as const
}

export function getVodClipCameraNameStartStartTsEndEndTsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vod.clip>[0],
  params2: Parameters<ReturnType<typeof client.vod.clip>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVodClipCameraNameStartStartTsEndEndTsQueryKey>
  >({
    queryKey: getVodClipCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vod
        .clip(params)
        .start(params2)
        .end(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVodClipCameraNameStartStartTsEndEndTs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vod.clip>[0],
  params2: () => Parameters<ReturnType<typeof client.vod.clip>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVodClipCameraNameStartStartTsEndEndTsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVodClipCameraNameStartStartTsEndEndTsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVodCameraNameStreamStartStartTsEndEndTsQueryKey(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>>['start']>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vod',
    '/vod/{camera_name}/{stream}/start/{start_ts}/end/{end_ts}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getVodCameraNameStreamStartStartTsEndEndTsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vod>[0],
  params2: Parameters<ReturnType<typeof client.vod>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vod>>['start']>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVodCameraNameStreamStartStartTsEndEndTsQueryKey>
  >({
    queryKey: getVodCameraNameStreamStartStartTsEndEndTsQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vod(params)(params2)
        .start(params3)
        .end(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVodCameraNameStreamStartStartTsEndEndTs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.vod>[0],
  params2: () => Parameters<ReturnType<typeof client.vod>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.vod>>['start']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVodCameraNameStreamStartStartTsEndEndTsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVodCameraNameStreamStartStartTsEndEndTsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEventsEventIdSnapshotJpgQueryKey(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['snapshot.jpg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}/snapshot.jpg', params, keyArgs] as const
}

export function getEventsEventIdSnapshotJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['snapshot.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdSnapshotJpgQueryKey>
  >({
    queryKey: getEventsEventIdSnapshotJpgQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        ['snapshot.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventIdSnapshotJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdSnapshotJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['snapshot.jpg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsEventIdSnapshotJpgQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameGridJpgQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['grid.jpg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/grid.jpg', params, keyArgs] as const
}

export function getCameraNameGridJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['grid.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameGridJpgQueryKey>
  >({
    queryKey: getCameraNameGridJpgQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['grid.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameGridJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameGridJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['grid.jpg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCameraNameGridJpgQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteCameraNameRegionGridMutationKey() {
  return ['{camera_name}', '/{camera_name}/region_grid', 'DELETE'] as const
}

export function getDeleteCameraNameRegionGridMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['region_grid']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['region_grid']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['region_grid']['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['region_grid']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCameraNameRegionGridMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).region_grid.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCameraNameRegionGrid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['region_grid']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['region_grid']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['region_grid']['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['region_grid']['delete']>[1]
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
    const mutationDefaults = getDeleteCameraNameRegionGridMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsEventIdSnapshotCleanWebpQueryKey(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}/snapshot-clean.webp', params, keyArgs] as const
}

export function getEventsEventIdSnapshotCleanWebpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdSnapshotCleanWebpQueryKey>
  >({
    queryKey: getEventsEventIdSnapshotCleanWebpQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        ['snapshot-clean.webp'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventIdSnapshotCleanWebp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdSnapshotCleanWebpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsEventIdSnapshotCleanWebpQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEventsEventIdClipMp4QueryKey(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['clip.mp4']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}/clip.mp4', params, keyArgs] as const
}

export function getEventsEventIdClipMp4QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['clip.mp4']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdClipMp4QueryKey>
  >({
    queryKey: getEventsEventIdClipMp4QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        ['clip.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventIdClipMp4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdClipMp4QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['clip.mp4']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsEventIdClipMp4QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getReviewReviewIdClipMp4QueryKey(
  params: Parameters<typeof client.review>[0],
  options?: Parameters<ReturnType<typeof client.review>['clip.mp4']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/{review_id}/clip.mp4', params, keyArgs] as const
}

export function getReviewReviewIdClipMp4QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.review>[0],
  options?: Parameters<ReturnType<typeof client.review>['clip.mp4']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReviewReviewIdClipMp4QueryKey>
  >({
    queryKey: getReviewReviewIdClipMp4QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .review(params)
        ['clip.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReviewReviewIdClipMp4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReviewReviewIdClipMp4QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review>['clip.mp4']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReviewReviewIdClipMp4QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEventsEventIdPreviewGifQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{event_id}/preview.gif', params] as const
}

export function getEventsEventIdPreviewGifQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['preview.gif']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdPreviewGifQueryKey>
  >({
    queryKey: getEventsEventIdPreviewGifQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        ['preview.gif'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsEventIdPreviewGif<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdPreviewGifQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['preview.gif']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsEventIdPreviewGifQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameStartStartTsEndEndTsPreviewGifQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{camera_name}',
    '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.gif',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCameraNameStartStartTsEndEndTsPreviewGifQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameStartStartTsEndEndTsPreviewGifQueryKey>
  >({
    queryKey: getCameraNameStartStartTsEndEndTsPreviewGifQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .start(params2)
        .end(params3)
        ['preview.gif'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameStartStartTsEndEndTsPreviewGif<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['start']>['end']
                >['preview.gif']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameStartStartTsEndEndTsPreviewGifQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameStartStartTsEndEndTsPreviewGifQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{camera_name}',
    '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.mp4',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getCameraNameStartStartTsEndEndTsPreviewMp4QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['start']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey>
  >({
    queryKey: getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .start(params2)
        .end(params3)
        ['preview.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameStartStartTsEndEndTsPreviewMp4<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['start']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['start']>['end']
                >['preview.mp4']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameStartStartTsEndEndTsPreviewMp4QueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getReviewEventIdPreviewQueryKey(
  params: Parameters<typeof client.review>[0],
  options?: Parameters<ReturnType<typeof client.review>['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/{event_id}/preview', params, keyArgs] as const
}

export function getReviewEventIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.review>[0],
  options?: Parameters<ReturnType<typeof client.review>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReviewEventIdPreviewQueryKey>
  >({
    queryKey: getReviewEventIdPreviewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .review(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReviewEventIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReviewEventIdPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review>['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReviewEventIdPreviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPreviewFileNameThumbnailWebpQueryKey(
  params: Parameters<typeof client.preview>[0],
) {
  return ['preview', '/preview/{file_name}/thumbnail.webp', params] as const
}

export function getPreviewFileNameThumbnailWebpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: Parameters<ReturnType<typeof client.preview>['thumbnail.webp']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewFileNameThumbnailWebpQueryKey>
  >({
    queryKey: getPreviewFileNameThumbnailWebpQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        ['thumbnail.webp'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreviewFileNameThumbnailWebp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preview>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreviewFileNameThumbnailWebpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['thumbnail.webp']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreviewFileNameThumbnailWebpQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPreviewFileNameThumbnailJpgQueryKey(
  params: Parameters<typeof client.preview>[0],
) {
  return ['preview', '/preview/{file_name}/thumbnail.jpg', params] as const
}

export function getPreviewFileNameThumbnailJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.preview>[0],
  options?: Parameters<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPreviewFileNameThumbnailJpgQueryKey>
  >({
    queryKey: getPreviewFileNameThumbnailJpgQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .preview(params)
        ['thumbnail.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPreviewFileNameThumbnailJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.preview>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPreviewFileNameThumbnailJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPreviewFileNameThumbnailJpgQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameLabelThumbnailJpgQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{camera_name}', '/{camera_name}/{label}/thumbnail.jpg', params, params2] as const
}

export function getCameraNameLabelThumbnailJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameLabelThumbnailJpgQueryKey>
  >({
    queryKey: getCameraNameLabelThumbnailJpgQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['thumbnail.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameLabelThumbnailJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameLabelThumbnailJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameLabelThumbnailJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameLabelBestJpgQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{camera_name}', '/{camera_name}/{label}/best.jpg', params, params2] as const
}

export function getCameraNameLabelBestJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameLabelBestJpgQueryKey>
  >({
    queryKey: getCameraNameLabelBestJpgQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['best.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameLabelBestJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameLabelBestJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameLabelBestJpgQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameLabelClipMp4QueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{camera_name}', '/{camera_name}/{label}/clip.mp4', params, params2] as const
}

export function getCameraNameLabelClipMp4QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameLabelClipMp4QueryKey>
  >({
    queryKey: getCameraNameLabelClipMp4QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['clip.mp4'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameLabelClipMp4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameLabelClipMp4QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameLabelClipMp4QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameLabelSnapshotJpgQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{camera_name}', '/{camera_name}/{label}/snapshot.jpg', params, params2] as const
}

export function getCameraNameLabelSnapshotJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameLabelSnapshotJpgQueryKey>
  >({
    queryKey: getCameraNameLabelSnapshotJpgQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)['snapshot.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameLabelSnapshotJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameLabelSnapshotJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameLabelSnapshotJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostCameraNameSearchMotionMutationKey() {
  return ['{camera_name}', '/{camera_name}/search/motion', 'POST'] as const
}

export function getPostCameraNameSearchMotionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['search']['motion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['search']['motion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['search']['motion']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['search']['motion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCameraNameSearchMotionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).search.motion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCameraNameSearchMotion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['search']['motion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['search']['motion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['search']['motion']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['search']['motion']['post']>[1]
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
    const mutationDefaults = getPostCameraNameSearchMotionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCameraNameSearchMotionJobIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['search']['motion']>[0],
) {
  return ['{camera_name}', '/{camera_name}/search/motion/{job_id}', params, params2] as const
}

export function getCameraNameSearchMotionJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['search']['motion']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameSearchMotionJobIdQueryKey>
  >({
    queryKey: getCameraNameSearchMotionJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .search.motion(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameSearchMotionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['search']['motion']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameSearchMotionJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameSearchMotionJobIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostCameraNameSearchMotionJobIdCancelMutationKey() {
  return ['{camera_name}', '/{camera_name}/search/motion/{job_id}/cancel', 'POST'] as const
}

export function getPostCameraNameSearchMotionJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['search']['motion']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCameraNameSearchMotionJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).search.motion(params2).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCameraNameSearchMotionJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['search']['motion']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']
            >[1]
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
    const mutationDefaults = getPostCameraNameSearchMotionJobIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRecordingsStorageQueryKey() {
  return ['recordings', '/recordings/storage'] as const
}

export function getRecordingsStorageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.storage.get>>['error'], null>,
>(options?: Parameters<typeof client.recordings.storage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recordings.storage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordingsStorageQueryKey>
  >({
    queryKey: getRecordingsStorageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recordings.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecordingsStorage<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.storage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recordings.storage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecordingsStorageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.storage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordingsStorageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRecordingsSummaryQueryKey(
  options?: Parameters<typeof client.recordings.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings/summary', keyArgs] as const
}

export function getRecordingsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.recordings.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recordings.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordingsSummaryQueryKey>
  >({
    queryKey: getRecordingsSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recordings.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecordingsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recordings.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecordingsSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordingsSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCameraNameRecordingsSummaryQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['recordings']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/recordings/summary', params, keyArgs] as const
}

export function getCameraNameRecordingsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['recordings']['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameRecordingsSummaryQueryKey>
  >({
    queryKey: getCameraNameRecordingsSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).recordings.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameRecordingsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameRecordingsSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recordings']['summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameRecordingsSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameRecordingsCoverageQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['recordings']['coverage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/recordings/coverage', params, keyArgs] as const
}

export function getCameraNameRecordingsCoverageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['recordings']['coverage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameRecordingsCoverageQueryKey>
  >({
    queryKey: getCameraNameRecordingsCoverageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).recordings.coverage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameRecordingsCoverage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameRecordingsCoverageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['recordings']['coverage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCameraNameRecordingsCoverageQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCameraNameRecordingsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/recordings', params, keyArgs] as const
}

export function getCameraNameRecordingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['recordings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCameraNameRecordingsQueryKey>
  >({
    queryKey: getCameraNameRecordingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCameraNameRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCameraNameRecordingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recordings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCameraNameRecordingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRecordingsUnavailableQueryKey(
  options?: Parameters<typeof client.recordings.unavailable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings/unavailable', keyArgs] as const
}

export function getRecordingsUnavailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.unavailable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.unavailable.get>>['error'], null>,
>(options?: Parameters<typeof client.recordings.unavailable.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recordings.unavailable.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecordingsUnavailableQueryKey>
  >({
    queryKey: getRecordingsUnavailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recordings.unavailable.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRecordingsUnavailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.unavailable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.unavailable.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recordings.unavailable.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecordingsUnavailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.unavailable.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecordingsUnavailableQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteRecordingsStartStartEndEndMutationKey() {
  return ['recordings', '/recordings/start/{start}/end/{end}', 'DELETE'] as const
}

export function getDeleteRecordingsStartStartEndEndMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recordings.start>[0],
  params2: Parameters<ReturnType<typeof client.recordings.start>['end']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecordingsStartStartEndEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recordings
        .start(params)
        .end(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRecordingsStartStartEndEnd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recordings.start>[0],
  params2: () => Parameters<ReturnType<typeof client.recordings.start>['end']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteRecordingsStartStartEndEndMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDebugReplayStartMutationKey() {
  return ['debug_replay', '/debug_replay/start', 'POST'] as const
}

export function getPostDebugReplayStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.debug_replay.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.debug_replay.start.post>[0]
      options?: Parameters<typeof client.debug_replay.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebugReplayStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.debug_replay.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebugReplayStart<
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug_replay.start.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.debug_replay.start.post>[0]
            options?: Parameters<typeof client.debug_replay.start.post>[1]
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
    const mutationDefaults = getPostDebugReplayStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDebugReplayStartFromExportMutationKey() {
  return ['debug_replay', '/debug_replay/start_from_export', 'POST'] as const
}

export function getPostDebugReplayStartFromExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.debug_replay.start_from_export.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.debug_replay.start_from_export.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.debug_replay.start_from_export.post>[0]
      options?: Parameters<typeof client.debug_replay.start_from_export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebugReplayStartFromExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.debug_replay.start_from_export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebugReplayStartFromExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.debug_replay.start_from_export.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug_replay.start_from_export.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.debug_replay.start_from_export.post>[0]
            options?: Parameters<typeof client.debug_replay.start_from_export.post>[1]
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
    const mutationDefaults = getPostDebugReplayStartFromExportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDebugReplayStatusQueryKey() {
  return ['debug_replay', '/debug_replay/status'] as const
}

export function getDebugReplayStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug_replay.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.status.get>>['error'], null>,
>(options?: Parameters<typeof client.debug_replay.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug_replay.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugReplayStatusQueryKey>
  >({
    queryKey: getDebugReplayStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug_replay.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDebugReplayStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug_replay.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug_replay.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDebugReplayStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug_replay.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDebugReplayStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDebugReplayStopMutationKey() {
  return ['debug_replay', '/debug_replay/stop', 'POST'] as const
}

export function getPostDebugReplayStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.debug_replay.stop.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.debug_replay.stop.post>[0]
      options?: Parameters<typeof client.debug_replay.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebugReplayStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.debug_replay.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebugReplayStop<
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug_replay.stop.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.debug_replay.stop.post>[0]
            options?: Parameters<typeof client.debug_replay.stop.post>[1]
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
    const mutationDefaults = getPostDebugReplayStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
