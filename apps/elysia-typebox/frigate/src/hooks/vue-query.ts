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

export function getAnalyticsPreviewQueryOptions(
  options?: Parameters<typeof client.analytics.preview.get>[0],
) {
  return {
    queryKey: getAnalyticsPreviewQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.preview.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsPreview<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.preview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.preview.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.preview.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.preview.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.preview.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsPreviewQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.preview.get({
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

export function getAuthFirstTimeLoginQueryKey() {
  return ['auth', '/auth/first_time_login'] as const
}

export function getAuthFirstTimeLoginQueryOptions(
  options?: Parameters<typeof client.auth.first_time_login.get>[0],
) {
  return {
    queryKey: getAuthFirstTimeLoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.first_time_login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthFirstTimeLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.first_time_login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.first_time_login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.first_time_login.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.auth.first_time_login.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthFirstTimeLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.first_time_login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthFirstTimeLoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.first_time_login.get({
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

export function getAuthQueryKey() {
  return ['auth', '/auth'] as const
}

export function getAuthQueryOptions(options?: Parameters<typeof client.auth.get>[0]) {
  return {
    queryKey: getAuthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.get({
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

export function getProfileQueryKey() {
  return ['profile', '/profile'] as const
}

export function getProfileQueryOptions(options?: Parameters<typeof client.profile.get>[0]) {
  return {
    queryKey: getProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          ReturnType<typeof getProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profile.get({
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

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions(options?: Parameters<typeof client.logout.get>[0]) {
  return {
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          ReturnType<typeof getLogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logout.get({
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

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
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
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'DELETE'] as const
}

export function getDeleteUsersUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUsernameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUsernamePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUsernamePasswordMutationOptions<TError, TOnMutateResult>(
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

export function getPutUsersUsernameRoleMutationKey() {
  return ['users', '/users/{username}/role', 'PUT'] as const
}

export function getPutUsersUsernameRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).role.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUsernameRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUsernameRoleMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGo2rtcStreamsQueryKey() {
  return ['go2rtc', '/go2rtc/streams'] as const
}

export function getGo2rtcStreamsQueryOptions(
  options?: Parameters<typeof client.go2rtc.streams.get>[0],
) {
  return {
    queryKey: getGo2rtcStreamsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.go2rtc.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGo2rtcStreams<
  TData = Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.go2rtc.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.go2rtc.streams.get>>, { error: null }>['data'],
          ReturnType<typeof getGo2rtcStreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.go2rtc.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGo2rtcStreamsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.go2rtc.streams.get({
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

export function getGo2rtcStreamsStreamNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
) {
  return ['go2rtc', '/go2rtc/streams/{stream_name}', toValue(params)] as const
}

export function getGo2rtcStreamsStreamNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
  options?: Parameters<ReturnType<typeof client.go2rtc.streams>['get']>[0],
) {
  return {
    queryKey: computed(() => getGo2rtcStreamsStreamNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.go2rtc
        .streams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGo2rtcStreamsStreamName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGo2rtcStreamsStreamNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.go2rtc.streams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGo2rtcStreamsStreamNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.go2rtc
          .streams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>) {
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
      const { data, error } = await client.go2rtc.streams(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGo2rtcStreamsStreamName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGo2rtcStreamsStreamNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteGo2rtcStreamsStreamNameMutationKey() {
  return ['go2rtc', '/go2rtc/streams/{stream_name}', 'DELETE'] as const
}

export function getDeleteGo2rtcStreamsStreamNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>) {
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
      const { data, error } = await client.go2rtc.streams(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGo2rtcStreamsStreamName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGo2rtcStreamsStreamNameMutationOptions<TError, TOnMutateResult>(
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

export function getGo2rtcStreamsStreamNameBitrateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
) {
  return ['go2rtc', '/go2rtc/streams/{stream_name}/bitrate', toValue(params)] as const
}

export function getGo2rtcStreamsStreamNameBitrateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
  options?: Parameters<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>[0],
) {
  return {
    queryKey: computed(() => getGo2rtcStreamsStreamNameBitrateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.go2rtc
        .streams(toValue(params))
        .bitrate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGo2rtcStreamsStreamNameBitrate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.go2rtc.streams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGo2rtcStreamsStreamNameBitrateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.go2rtc.streams>['bitrate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGo2rtcStreamsStreamNameBitrateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.go2rtc
          .streams(toValue(params))
          .bitrate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFfprobeQueryKey(options?: Parameters<typeof client.ffprobe.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ffprobe', '/ffprobe', keyArgs] as const
}

export function getFfprobeQueryOptions(options?: Parameters<typeof client.ffprobe.get>[0]) {
  return {
    queryKey: getFfprobeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ffprobe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFfprobe<
  TData = Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffprobe.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ffprobe.get>>, { error: null }>['data'],
          ReturnType<typeof getFfprobeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ffprobe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFfprobeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ffprobe.get({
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

export function getKeyframeAnalysisQueryKey(
  options?: Parameters<typeof client.keyframe_analysis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keyframe_analysis', '/keyframe_analysis', keyArgs] as const
}

export function getKeyframeAnalysisQueryOptions(
  options?: Parameters<typeof client.keyframe_analysis.get>[0],
) {
  return {
    queryKey: getKeyframeAnalysisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.keyframe_analysis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKeyframeAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.keyframe_analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keyframe_analysis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.keyframe_analysis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.keyframe_analysis.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKeyframeAnalysisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keyframe_analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeyframeAnalysisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.keyframe_analysis.get({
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

export function getFfprobeSnapshotQueryKey(
  options?: Parameters<typeof client.ffprobe.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ffprobe', '/ffprobe/snapshot', keyArgs] as const
}

export function getFfprobeSnapshotQueryOptions(
  options?: Parameters<typeof client.ffprobe.snapshot.get>[0],
) {
  return {
    queryKey: getFfprobeSnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ffprobe.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFfprobeSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ffprobe.snapshot.get>>, { error: null }>['data'],
          ReturnType<typeof getFfprobeSnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ffprobe.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFfprobeSnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ffprobe.snapshot.get({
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

export function getReolinkDetectQueryKey(
  options?: Parameters<typeof client.reolink.detect.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reolink', '/reolink/detect', keyArgs] as const
}

export function getReolinkDetectQueryOptions(
  options?: Parameters<typeof client.reolink.detect.get>[0],
) {
  return {
    queryKey: getReolinkDetectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reolink.detect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReolinkDetect<
  TData = Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reolink.detect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reolink.detect.get>>, { error: null }>['data'],
          ReturnType<typeof getReolinkDetectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reolink.detect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReolinkDetectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reolink.detect.get({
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

export function getOnvifProbeQueryKey(options?: Parameters<typeof client.onvif.probe.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['onvif', '/onvif/probe', keyArgs] as const
}

export function getOnvifProbeQueryOptions(options?: Parameters<typeof client.onvif.probe.get>[0]) {
  return {
    queryKey: getOnvifProbeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.onvif.probe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOnvifProbe<
  TData = Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.onvif.probe.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.onvif.probe.get>>, { error: null }>['data'],
          ReturnType<typeof getOnvifProbeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.onvif.probe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOnvifProbeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.onvif.probe.get({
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

export function getDeleteCamerasCameraNameMutationKey() {
  return ['cameras', '/cameras/{camera_name}', 'DELETE'] as const
}

export function getDeleteCamerasCameraNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cameras>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cameras>[0]>) {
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
      const { data, error } = await client.cameras(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCamerasCameraName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cameras>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cameras>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCamerasCameraNameMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.camera>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.camera>['set']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.camera>['set']>>[0]>,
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
      const { data, error } = await client
        .camera(toValue(params))
        .set(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCameraCameraNameSetFeatureSubCommand<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.camera>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.camera>['set']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.camera>['set']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCameraCameraNameSetFeatureSubCommandMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.camera>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.camera>['set']>[0]>,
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
      const { data, error } = await client
        .camera(toValue(params))
        .set(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCameraCameraNameSetFeature<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.camera>['set']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.camera>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.camera>['set']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCameraCameraNameSetFeatureMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getChatToolsQueryKey() {
  return ['chat', '/chat/tools'] as const
}

export function getChatToolsQueryOptions(options?: Parameters<typeof client.chat.tools.get>[0]) {
  return {
    queryKey: getChatToolsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatTools<
  TData = Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.tools.get>>, { error: null }>['data'],
          ReturnType<typeof getChatToolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatToolsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.tools.get({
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

export function usePostChatExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.execute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.execute.post>[0]
            options?: Parameters<typeof client.chat.execute.post>[1]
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
  const mutationDefaults = getPostChatExecuteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostChatCompletion<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.completion.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.completion.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.completion.post>[0]
            options?: Parameters<typeof client.chat.completion.post>[1]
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
  const mutationDefaults = getPostChatCompletionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVlmMonitorQueryKey() {
  return ['vlm', '/vlm/monitor'] as const
}

export function getVlmMonitorQueryOptions(options?: Parameters<typeof client.vlm.monitor.get>[0]) {
  return {
    queryKey: getVlmMonitorQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vlm.monitor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVlmMonitor<
  TData = Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.get>>, { error: null }>['data'],
          ReturnType<typeof getVlmMonitorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vlm.monitor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVlmMonitorQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vlm.monitor.get({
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

export function usePostVlmMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.vlm.monitor.post>[0]
            options?: Parameters<typeof client.vlm.monitor.post>[1]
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
  const mutationDefaults = getPostVlmMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteVlmMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.vlm.monitor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vlm.monitor.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.vlm.monitor.delete>[0]
            options?: Parameters<typeof client.vlm.monitor.delete>[1]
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
  const mutationDefaults = getDeleteVlmMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFacesQueryKey() {
  return ['faces', '/faces'] as const
}

export function getFacesQueryOptions(options?: Parameters<typeof client.faces.get>[0]) {
  return {
    queryKey: getFacesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.faces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFaces<
  TData = Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.faces.get>>, { error: null }>['data'],
          ReturnType<typeof getFacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.faces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFacesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.faces.get({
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

export function usePostFacesReprocess<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.reprocess.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faces.reprocess.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faces.reprocess.post>[0]
            options?: Parameters<typeof client.faces.reprocess.post>[1]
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
  const mutationDefaults = getPostFacesReprocessMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.faces.train>[0]>) {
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
      const { data, error } = await client.faces.train(toValue(params)).classify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFacesTrainNameClassify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces.train>['classify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces.train>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFacesTrainNameClassifyMutationOptions<TError, TOnMutateResult>(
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

export function getPostFacesNameCreateMutationKey() {
  return ['faces', '/faces/{name}/create', 'POST'] as const
}

export function getPostFacesNameCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFacesNameCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFacesNameCreateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFacesNameRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFacesNameRegisterMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostFacesRecognize<
  TError = Exclude<Awaited<ReturnType<typeof client.faces.recognize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.faces.recognize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.faces.recognize.post>[0]
            options?: Parameters<typeof client.faces.recognize.post>[1]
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
  const mutationDefaults = getPostFacesRecognizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).reclassify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFacesNameReclassify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['reclassify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFacesNameReclassifyMutationOptions<TError, TOnMutateResult>(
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

export function getPostFacesNameDeleteMutationKey() {
  return ['faces', '/faces/{name}/delete', 'POST'] as const
}

export function getPostFacesNameDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFacesNameDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFacesNameDeleteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>) {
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
      const { data, error } = await client.faces(toValue(params)).rename.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFacesOldNameRename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.faces>['rename']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.faces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFacesOldNameRenameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutLprReprocess<
  TError = Exclude<Awaited<ReturnType<typeof client.lpr.reprocess.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lpr.reprocess.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lpr.reprocess.put>[0]
            options: Parameters<typeof client.lpr.reprocess.put>[1]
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
  const mutationDefaults = getPutLprReprocessMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.reindex.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reindex.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.reindex.put>[0]
            options?: Parameters<typeof client.reindex.put>[1]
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
  const mutationDefaults = getPutReindexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutAudioTranscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.audio.transcribe.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.audio.transcribe.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.audio.transcribe.put>[0]
            options?: Parameters<typeof client.audio.transcribe.put>[1]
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
  const mutationDefaults = getPutAudioTranscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClassificationNameDatasetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
) {
  return ['classification', '/classification/{name}/dataset', toValue(params)] as const
}

export function getClassificationNameDatasetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: Parameters<ReturnType<typeof client.classification>['dataset']['get']>[0],
) {
  return {
    queryKey: computed(() => getClassificationNameDatasetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .classification(toValue(params))
        .dataset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClassificationNameDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['dataset']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationNameDatasetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classification>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClassificationNameDatasetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .classification(toValue(params))
          .dataset.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClassificationAttributesQueryKey(
  options?: Parameters<typeof client.classification.attributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classification', '/classification/attributes', keyArgs] as const
}

export function getClassificationAttributesQueryOptions(
  options?: Parameters<typeof client.classification.attributes.get>[0],
) {
  return {
    queryKey: getClassificationAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.classification.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClassificationAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.classification.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classification.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.classification.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.classification.attributes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classification.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClassificationAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.classification.attributes.get({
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

export function getClassificationNameTrainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
) {
  return ['classification', '/classification/{name}/train', toValue(params)] as const
}

export function getClassificationNameTrainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: Parameters<ReturnType<typeof client.classification>['train']['get']>[0],
) {
  return {
    queryKey: computed(() => getClassificationNameTrainQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .classification(toValue(params))
        .train.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClassificationNameTrain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classification>['train']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClassificationNameTrainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classification>['train']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClassificationNameTrainQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .classification(toValue(params))
          .train.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>) {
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
      const { data, error } = await client.classification(toValue(params)).train.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassificationNameTrain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['train']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationNameTrainMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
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
        .classification(toValue(params))
        .dataset(toValue(params2))
        .delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassificationNameDatasetCategoryDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationNameDatasetCategoryDeleteMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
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
        .classification(toValue(params))
        .dataset(toValue(params2))
        .reclassify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassificationNameDatasetCategoryReclassify<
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
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationNameDatasetCategoryReclassifyMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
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
        .classification(toValue(params))
        .dataset(toValue(params2))
        .rename.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassificationNameDatasetOldCategoryRename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['rename']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClassificationNameDatasetOldCategoryRenameMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>) {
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
        .classification(toValue(params))
        .dataset.categorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassificationNameDatasetCategorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.classification>['dataset']['categorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationNameDatasetCategorizeMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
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
        .classification(toValue(params))
        .dataset(toValue(params2))
        .create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassificationNameDatasetCategoryCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classification>['dataset']>['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.classification>['dataset']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationNameDatasetCategoryCreateMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>) {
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
      const { data, error } = await client
        .classification(toValue(params))
        .train.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassificationNameTrainDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.classification>['train']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationNameTrainDeleteMutationOptions<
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

export function usePostClassificationGenerateExamplesState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.classification.generate_examples.state.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationGenerateExamplesStateMutationOptions<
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

export function usePostClassificationGenerateExamplesObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.classification.generate_examples.object.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassificationGenerateExamplesObjectMutationOptions<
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

export function getDeleteClassificationNameMutationKey() {
  return ['classification', '/classification/{name}', 'DELETE'] as const
}

export function getDeleteClassificationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>) {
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
      const { data, error } = await client.classification(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClassificationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.classification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClassificationNameMutationOptions<TError, TOnMutateResult>(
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

export function getReviewQueryKey(options?: Parameters<typeof client.review.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review', keyArgs] as const
}

export function getReviewQueryOptions(options?: Parameters<typeof client.review.get>[0]) {
  return {
    queryKey: getReviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.review.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReview<
  TData = Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.review.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.review.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.review.get({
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

export function getReviewIdsQueryKey(options: Parameters<typeof client.review_ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review_ids', '/review_ids', keyArgs] as const
}

export function getReviewIdsQueryOptions(options: Parameters<typeof client.review_ids.get>[0]) {
  return {
    queryKey: getReviewIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.review_ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviewIds<
  TData = Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review_ids.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.review_ids.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.review_ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.review_ids.get({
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

export function getReviewSummaryQueryKey(
  options?: Parameters<typeof client.review.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/summary', keyArgs] as const
}

export function getReviewSummaryQueryOptions(
  options?: Parameters<typeof client.review.summary.get>[0],
) {
  return {
    queryKey: getReviewSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.review.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviewSummary<
  TData = Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.review.summary.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.review.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.review.summary.get({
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

export function usePostReviewsViewed<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.viewed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.viewed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.viewed.post>[0]
            options?: Parameters<typeof client.reviews.viewed.post>[1]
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
  const mutationDefaults = getPostReviewsViewedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostReviewsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.delete.post>[0]
            options?: Parameters<typeof client.reviews.delete.post>[1]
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
  const mutationDefaults = getPostReviewsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReviewActivityMotionQueryKey(
  options?: Parameters<typeof client.review.activity.motion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/activity/motion', keyArgs] as const
}

export function getReviewActivityMotionQueryOptions(
  options?: Parameters<typeof client.review.activity.motion.get>[0],
) {
  return {
    queryKey: getReviewActivityMotionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.review.activity.motion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviewActivityMotion<
  TData = Extract<
    Awaited<ReturnType<typeof client.review.activity.motion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.review.activity.motion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.review.activity.motion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.review.activity.motion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewActivityMotionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.review.activity.motion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewActivityMotionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.review.activity.motion.get({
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

export function getReviewEventEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.review.event>[0]>,
) {
  return ['review', '/review/event/{event_id}', toValue(params)] as const
}

export function getReviewEventEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.review.event>[0]>,
  options?: Parameters<ReturnType<typeof client.review.event>['get']>[0],
) {
  return {
    queryKey: computed(() => getReviewEventEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.review
        .event(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReviewEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review.event>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewEventEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReviewEventEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.review
          .event(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReviewReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
) {
  return ['review', '/review/{review_id}', toValue(params)] as const
}

export function getReviewReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: Parameters<ReturnType<typeof client.review>['get']>[0],
) {
  return {
    queryKey: computed(() => getReviewReviewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .review(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReviewReviewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .review(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>) {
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
      const { data, error } = await client
        .review(toValue(params))
        .regenerate_description.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReviewReviewIdRegenerateDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['regenerate_description']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReviewReviewIdRegenerateDescriptionMutationOptions<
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

export function getDeleteReviewReviewIdViewedMutationKey() {
  return ['review', '/review/{review_id}/viewed', 'DELETE'] as const
}

export function getDeleteReviewReviewIdViewedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['viewed']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>) {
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
      const { data, error } = await client.review(toValue(params)).viewed.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReviewReviewIdViewed<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['viewed']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReviewReviewIdViewedMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.review.summarize.start>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.review.summarize.start>['end']>[0]>,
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
        .start(toValue(params))
        .end(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReviewSummarizeStartStartTsEndEndTs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.review.summarize.start>['end']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review.summarize.start>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.review.summarize.start>['end']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReviewSummarizeStartStartTsEndEndTsMutationOptions<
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

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getConfigSchemaJsonQueryKey() {
  return ['config', '/config/schema.json'] as const
}

export function getConfigSchemaJsonQueryOptions(
  options?: Parameters<(typeof client.config)['schema.json']['get']>[0],
) {
  return {
    queryKey: getConfigSchemaJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config['schema.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfigSchemaJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.config)['schema.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConfigSchemaJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.config)['schema.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigSchemaJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config['schema.json'].get({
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

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions(options?: Parameters<typeof client.version.get>[0]) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.version.get({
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

export function getStatsQueryKey() {
  return ['stats', '/stats'] as const
}

export function getStatsQueryOptions(options?: Parameters<typeof client.stats.get>[0]) {
  return {
    queryKey: getStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.get({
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

export function getStatsHistoryQueryKey(options?: Parameters<typeof client.stats.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/history', keyArgs] as const
}

export function getStatsHistoryQueryOptions(
  options?: Parameters<typeof client.stats.history.get>[0],
) {
  return {
    queryKey: getStatsHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsHistory<
  TData = Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.history.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.history.get({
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

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions(options?: Parameters<typeof client.metrics.get>[0]) {
  return {
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.get({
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

export function getGenaiModelsQueryKey() {
  return ['genai', '/genai/models'] as const
}

export function getGenaiModelsQueryOptions(
  options?: Parameters<typeof client.genai.models.get>[0],
) {
  return {
    queryKey: getGenaiModelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genai.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenaiModels<
  TData = Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genai.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genai.models.get>>, { error: null }>['data'],
          ReturnType<typeof getGenaiModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genai.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenaiModelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genai.models.get({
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

export function getGenaiRolesQueryKey() {
  return ['genai', '/genai/roles'] as const
}

export function getGenaiRolesQueryOptions(options?: Parameters<typeof client.genai.roles.get>[0]) {
  return {
    queryKey: getGenaiRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genai.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenaiRoles<
  TData = Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genai.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genai.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getGenaiRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.genai.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenaiRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genai.roles.get({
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

export function usePostGenaiProbe<
  TError = Exclude<Awaited<ReturnType<typeof client.genai.probe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.genai.probe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.genai.probe.post>[0]
            options?: Parameters<typeof client.genai.probe.post>[1]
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
  const mutationDefaults = getPostGenaiProbeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getProfilesQueryKey() {
  return ['profiles', '/profiles'] as const
}

export function getProfilesQueryOptions(options?: Parameters<typeof client.profiles.get>[0]) {
  return {
    queryKey: getProfilesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
          ReturnType<typeof getProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfilesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profiles.get({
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

export function getProfileActiveQueryKey() {
  return ['profile', '/profile/active'] as const
}

export function getProfileActiveQueryOptions(
  options?: Parameters<typeof client.profile.active.get>[0],
) {
  return {
    queryKey: getProfileActiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profile.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfileActive<
  TData = Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.profile.active.get>>, { error: null }>['data'],
          ReturnType<typeof getProfileActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfileActiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profile.active.get({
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

export function getFfmpegPresetsQueryKey() {
  return ['ffmpeg', '/ffmpeg/presets'] as const
}

export function getFfmpegPresetsQueryOptions(
  options?: Parameters<typeof client.ffmpeg.presets.get>[0],
) {
  return {
    queryKey: getFfmpegPresetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ffmpeg.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFfmpegPresets<
  TData = Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ffmpeg.presets.get>>, { error: null }>['data'],
          ReturnType<typeof getFfmpegPresetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ffmpeg.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFfmpegPresetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ffmpeg.presets.get({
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

export function getConfigRawPathsQueryKey() {
  return ['config', '/config/raw_paths'] as const
}

export function getConfigRawPathsQueryOptions(
  options?: Parameters<typeof client.config.raw_paths.get>[0],
) {
  return {
    queryKey: getConfigRawPathsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.raw_paths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfigRawPaths<
  TData = Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.raw_paths.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.raw_paths.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigRawPathsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.raw_paths.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigRawPathsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.raw_paths.get({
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

export function getConfigRawQueryKey() {
  return ['config', '/config/raw'] as const
}

export function getConfigRawQueryOptions(options?: Parameters<typeof client.config.raw.get>[0]) {
  return {
    queryKey: getConfigRawQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfigRaw<
  TData = Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.raw.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.raw.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigRawQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.raw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigRawQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.raw.get({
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

export function usePostConfigSave<
  TError = Exclude<Awaited<ReturnType<typeof client.config.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.save.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.save.post>[0]
            options: Parameters<typeof client.config.save.post>[1]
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
  const mutationDefaults = getPostConfigSaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutConfigSet<
  TError = Exclude<Awaited<ReturnType<typeof client.config.set.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.config.set.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.config.set.put>[0]
            options?: Parameters<typeof client.config.set.put>[1]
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
  const mutationDefaults = getPutConfigSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVainfoQueryKey() {
  return ['vainfo', '/vainfo'] as const
}

export function getVainfoQueryOptions(options?: Parameters<typeof client.vainfo.get>[0]) {
  return {
    queryKey: getVainfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vainfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVainfo<
  TData = Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vainfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vainfo.get>>, { error: null }>['data'],
          ReturnType<typeof getVainfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vainfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVainfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vainfo.get({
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

export function getNvinfoQueryKey() {
  return ['nvinfo', '/nvinfo'] as const
}

export function getNvinfoQueryOptions(options?: Parameters<typeof client.nvinfo.get>[0]) {
  return {
    queryKey: getNvinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nvinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNvinfo<
  TData = Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nvinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nvinfo.get>>, { error: null }>['data'],
          ReturnType<typeof getNvinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nvinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNvinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nvinfo.get({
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

export function getLogsServiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/{service}', toValue(params), keyArgs] as const
}

export function getLogsServiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsServiceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsService<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsServiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsServiceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restart.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.restart.post>[0]
            options?: Parameters<typeof client.restart.post>[1]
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
  const mutationDefaults = getPostRestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostMediaSync<
  TError = Exclude<Awaited<ReturnType<typeof client.media.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.media.sync.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.media.sync.post>[0]
            options?: Parameters<typeof client.media.sync.post>[1]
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
  const mutationDefaults = getPostMediaSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMediaSyncCurrentQueryKey() {
  return ['media', '/media/sync/current'] as const
}

export function getMediaSyncCurrentQueryOptions(
  options?: Parameters<typeof client.media.sync.current.get>[0],
) {
  return {
    queryKey: getMediaSyncCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media.sync.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMediaSyncCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.media.sync.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.media.sync.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.media.sync.current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.media.sync.current.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaSyncCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.media.sync.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMediaSyncCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media.sync.current.get({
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

export function getMediaSyncStatusJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.media.sync.status>[0]>,
) {
  return ['media', '/media/sync/status/{job_id}', toValue(params)] as const
}

export function getMediaSyncStatusJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.media.sync.status>[0]>,
  options?: Parameters<ReturnType<typeof client.media.sync.status>['get']>[0],
) {
  return {
    queryKey: computed(() => getMediaSyncStatusJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.media.sync
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMediaSyncStatusJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.media.sync.status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.media.sync.status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMediaSyncStatusJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.media.sync.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMediaSyncStatusJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.media.sync
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLabelsQueryKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels', keyArgs] as const
}

export function getLabelsQueryOptions(options?: Parameters<typeof client.labels.get>[0]) {
  return {
    queryKey: getLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          ReturnType<typeof getLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels.get({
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

export function getSubLabelsQueryKey(options?: Parameters<typeof client.sub_labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub_labels', '/sub_labels', keyArgs] as const
}

export function getSubLabelsQueryOptions(options?: Parameters<typeof client.sub_labels.get>[0]) {
  return {
    queryKey: getSubLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sub_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubLabels<
  TData = Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub_labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sub_labels.get>>, { error: null }>['data'],
          ReturnType<typeof getSubLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sub_labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sub_labels.get({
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

export function getCategorizedObjectNamesQueryKey(
  options?: Parameters<typeof client.categorized_object_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categorized_object_names', '/categorized_object_names', keyArgs] as const
}

export function getCategorizedObjectNamesQueryOptions(
  options?: Parameters<typeof client.categorized_object_names.get>[0],
) {
  return {
    queryKey: getCategorizedObjectNamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categorized_object_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategorizedObjectNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.categorized_object_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categorized_object_names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.categorized_object_names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.categorized_object_names.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategorizedObjectNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categorized_object_names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategorizedObjectNamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categorized_object_names.get({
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

export function getAudioLabelsQueryKey() {
  return ['audio_labels', '/audio_labels'] as const
}

export function getAudioLabelsQueryOptions(
  options?: Parameters<typeof client.audio_labels.get>[0],
) {
  return {
    queryKey: getAudioLabelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.audio_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAudioLabels<
  TData = Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audio_labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.audio_labels.get>>, { error: null }>['data'],
          ReturnType<typeof getAudioLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audio_labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAudioLabelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.audio_labels.get({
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

export function getPlusModelsQueryKey(options?: Parameters<typeof client.plus.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plus', '/plus/models', keyArgs] as const
}

export function getPlusModelsQueryOptions(options?: Parameters<typeof client.plus.models.get>[0]) {
  return {
    queryKey: getPlusModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plus.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlusModels<
  TData = Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plus.models.get>>, { error: null }>['data'],
          ReturnType<typeof getPlusModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plus.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlusModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plus.models.get({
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

export function usePostPlusValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.plus.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.plus.validate.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.plus.validate.post>[0]
            options?: Parameters<typeof client.plus.validate.post>[1]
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
  const mutationDefaults = getPostPlusValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecognizedLicensePlatesQueryKey(
  options?: Parameters<typeof client.recognized_license_plates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recognized_license_plates', '/recognized_license_plates', keyArgs] as const
}

export function getRecognizedLicensePlatesQueryOptions(
  options?: Parameters<typeof client.recognized_license_plates.get>[0],
) {
  return {
    queryKey: getRecognizedLicensePlatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recognized_license_plates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecognizedLicensePlates<
  TData = Extract<
    Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recognized_license_plates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recognized_license_plates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecognizedLicensePlatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recognized_license_plates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecognizedLicensePlatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recognized_license_plates.get({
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

export function getTimelineQueryKey(options?: Parameters<typeof client.timeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline', keyArgs] as const
}

export function getTimelineQueryOptions(options?: Parameters<typeof client.timeline.get>[0]) {
  return {
    queryKey: getTimelineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timeline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimeline<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timeline.get>>, { error: null }>['data'],
          ReturnType<typeof getTimelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimelineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timeline.get({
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

export function getTimelineHourlyQueryKey(
  options?: Parameters<typeof client.timeline.hourly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timeline', '/timeline/hourly', keyArgs] as const
}

export function getTimelineHourlyQueryOptions(
  options?: Parameters<typeof client.timeline.hourly.get>[0],
) {
  return {
    queryKey: getTimelineHourlyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timeline.hourly.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimelineHourly<
  TData = Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timeline.hourly.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timeline.hourly.get>>, { error: null }>['data'],
          ReturnType<typeof getTimelineHourlyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timeline.hourly.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimelineHourlyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timeline.hourly.get({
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

export function getPreviewCameraNameStartStartTsEndEndTsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0]
  >,
) {
  return [
    'preview',
    '/preview/{camera_name}/start/{start_ts}/end/{end_ts}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getPreviewCameraNameStartStartTsEndEndTsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPreviewCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewCameraNameStartStartTsEndEndTs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewCameraNameStartStartTsEndEndTsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreviewCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewYearMonthDayHourCameraNameTzNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.preview>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>[0]
  >,
) {
  return [
    'preview',
    '/preview/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getPreviewYearMonthDayHourCameraNameTzNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.preview>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPreviewYearMonthDayHourCameraNameTzNameQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))(
          toValue(params5),
        )
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewYearMonthDayHourCameraNameTzName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.preview>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getPreviewYearMonthDayHourCameraNameTzNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.preview>>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreviewYearMonthDayHourCameraNameTzNameQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))(
            toValue(params5),
          )
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0]
  >,
) {
  return [
    'preview',
    '/preview/{camera_name}/start/{start_ts}/end/{end_ts}/frames',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getPreviewCameraNameStartStartTsEndEndTsFramesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        .frames.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewCameraNameStartStartTsEndEndTsFrames<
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
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.preview>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.preview>['start']>['end']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.preview>['start']>['end']>['frames']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPreviewCameraNameStartStartTsEndEndTsFramesQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          .frames.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsPubkeyQueryKey() {
  return ['notifications', '/notifications/pubkey'] as const
}

export function getNotificationsPubkeyQueryOptions(
  options?: Parameters<typeof client.notifications.pubkey.get>[0],
) {
  return {
    queryKey: getNotificationsPubkeyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.pubkey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsPubkey<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.pubkey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.pubkey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.pubkey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.pubkey.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsPubkeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.pubkey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsPubkeyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.pubkey.get({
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

export function usePostNotificationsRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportsQueryKey(options?: Parameters<typeof client.exports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exports', '/exports', keyArgs] as const
}

export function getExportsQueryOptions(options?: Parameters<typeof client.exports.get>[0]) {
  return {
    queryKey: getExportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExports<
  TData = Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.exports.get>>, { error: null }>['data'],
          ReturnType<typeof getExportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exports.get({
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

export function getCasesQueryKey() {
  return ['cases', '/cases'] as const
}

export function getCasesQueryOptions(options?: Parameters<typeof client.cases.get>[0]) {
  return {
    queryKey: getCasesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCases<
  TData = Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cases.get>>, { error: null }>['data'],
          ReturnType<typeof getCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCasesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cases.get({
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

export function usePostCases<
  TError = Exclude<Awaited<ReturnType<typeof client.cases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cases.post>[0]
            options?: Parameters<typeof client.cases.post>[1]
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
  const mutationDefaults = getPostCasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCasesCaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
) {
  return ['cases', '/cases/{case_id}', toValue(params)] as const
}

export function getCasesCaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
  options?: Parameters<ReturnType<typeof client.cases>['get']>[0],
) {
  return {
    queryKey: computed(() => getCasesCaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCasesCaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCasesCaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCasesCaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCasesCaseIdMutationKey() {
  return ['cases', '/cases/{case_id}', 'DELETE'] as const
}

export function getDeleteCasesCaseIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>) {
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
      const { data, error } = await client.cases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCasesCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCasesCaseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCasesCaseIdMutationKey() {
  return ['cases', '/cases/{case_id}', 'PATCH'] as const
}

export function getPatchCasesCaseIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>) {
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
      const { data, error } = await client.cases(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCasesCaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cases>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCasesCaseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCasesCaseIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
) {
  return ['cases', '/cases/{case_id}/download', toValue(params)] as const
}

export function getCasesCaseIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
  options?: Parameters<ReturnType<typeof client.cases>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getCasesCaseIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .cases(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCasesCaseIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cases>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCasesCaseIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cases>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCasesCaseIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .cases(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJobsExportQueryKey() {
  return ['jobs', '/jobs/export'] as const
}

export function getJobsExportQueryOptions(options?: Parameters<typeof client.jobs.export.get>[0]) {
  return {
    queryKey: getJobsExportQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJobsExport<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jobs.export.get>>, { error: null }>['data'],
          ReturnType<typeof getJobsExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJobsExportQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs.export.get({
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

export function getJobsExportExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs.export>[0]>,
) {
  return ['jobs', '/jobs/export/{export_id}', toValue(params)] as const
}

export function getJobsExportExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs.export>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs.export>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsExportExportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jobs
        .export(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsExportExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs.export>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs.export>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsExportExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs.export>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsExportExportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jobs
          .export(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostExportsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.batch.post>[0]
            options?: Parameters<typeof client.exports.batch.post>[1]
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
  const mutationDefaults = getPostExportsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.export>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.export>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.export>['start']>['end']>[0]
  >,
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
        .export(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportCameraNameStartStartTimeEndEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.export>['start']>['end']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.export>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.export>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.export>['start']>['end']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportCameraNameStartStartTimeEndEndTimeMutationOptions<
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

export function getPatchExportEventIdRenameMutationKey() {
  return ['export', '/export/{event_id}/rename', 'PATCH'] as const
}

export function getPatchExportEventIdRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export>['rename']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.export>[0]>) {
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
      const { data, error } = await client.export(toValue(params)).rename.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExportEventIdRename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.export>['rename']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.export>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExportEventIdRenameMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.custom>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.export.custom>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>[0]
  >,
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
        .custom(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExportCustomCameraNameStartStartTimeEndEndTime<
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
  params: MaybeRefOrGetter<Parameters<typeof client.export.custom>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.export.custom>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.export.custom>['start']>['end']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportCustomCameraNameStartStartTimeEndEndTimeMutationOptions<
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

export function getExportsExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
) {
  return ['exports', '/exports/{export_id}', toValue(params)] as const
}

export function getExportsExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportsExportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .exports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportsExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExportsExportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .exports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostExportsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.delete.post>[0]
            options?: Parameters<typeof client.exports.delete.post>[1]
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
  const mutationDefaults = getPostExportsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostExportsReassign<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.reassign.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportsReassignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHardwareProbeQueryKey(
  options?: Parameters<typeof client.hardware.probe.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/probe', keyArgs] as const
}

export function getHardwareProbeQueryOptions(
  options?: Parameters<typeof client.hardware.probe.get>[0],
) {
  return {
    queryKey: getHardwareProbeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.probe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareProbe<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.probe.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hardware.probe.get>>, { error: null }>['data'],
          ReturnType<typeof getHardwareProbeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.probe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareProbeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.probe.get({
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

export function getHardwareHwaccelQueryKey(
  options?: Parameters<typeof client.hardware.hwaccel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/hwaccel', keyArgs] as const
}

export function getHardwareHwaccelQueryOptions(
  options?: Parameters<typeof client.hardware.hwaccel.get>[0],
) {
  return {
    queryKey: getHardwareHwaccelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.hwaccel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareHwaccel<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hardware.hwaccel.get>>, { error: null }>['data'],
          ReturnType<typeof getHardwareHwaccelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.hwaccel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareHwaccelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.hwaccel.get({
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

export function getNoticesQueryKey(options?: Parameters<typeof client.notices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notices', '/notices', keyArgs] as const
}

export function getNoticesQueryOptions(options?: Parameters<typeof client.notices.get>[0]) {
  return {
    queryKey: getNoticesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotices<
  TData = Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.notices.get>>, { error: null }>['data'],
          ReturnType<typeof getNoticesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNoticesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notices.get({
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

export function getNoticesStatsQueryKey() {
  return ['notices', '/notices/stats'] as const
}

export function getNoticesStatsQueryOptions(
  options?: Parameters<typeof client.notices.stats.get>[0],
) {
  return {
    queryKey: getNoticesStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notices.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNoticesStats<
  TData = Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.notices.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getNoticesStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notices.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNoticesStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notices.stats.get({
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

export function getNoticesMutedChecksQueryKey() {
  return ['notices', '/notices/muted_checks'] as const
}

export function getNoticesMutedChecksQueryOptions(
  options?: Parameters<typeof client.notices.muted_checks.get>[0],
) {
  return {
    queryKey: getNoticesMutedChecksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notices.muted_checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNoticesMutedChecks<
  TData = Extract<
    Awaited<ReturnType<typeof client.notices.muted_checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notices.muted_checks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notices.muted_checks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notices.muted_checks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNoticesMutedChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notices.muted_checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNoticesMutedChecksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notices.muted_checks.get({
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

export function useDeleteNoticesHidden<
  TError = Exclude<Awaited<ReturnType<typeof client.notices.hidden.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNoticesHiddenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notices>[0]>) {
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
      const { data, error } = await client.notices(toValue(params)).acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNoticesNoticeIdAcknowledge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['acknowledge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNoticesNoticeIdAcknowledgeMutationOptions<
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

export function getPostNoticesNoticeIdMuteMutationKey() {
  return ['notices', '/notices/{notice_id}/mute', 'POST'] as const
}

export function getPostNoticesNoticeIdMuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notices>[0]>) {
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
      const { data, error } = await client.notices(toValue(params)).mute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNoticesNoticeIdMute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['mute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNoticesNoticeIdMuteMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteNoticesNoticeIdHiddenMutationKey() {
  return ['notices', '/notices/{notice_id}/hidden', 'DELETE'] as const
}

export function getDeleteNoticesNoticeIdHiddenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['hidden']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notices>[0]>) {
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
      const { data, error } = await client.notices(toValue(params)).hidden.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNoticesNoticeIdHidden<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notices>['hidden']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNoticesNoticeIdHiddenMutationOptions<TError, TOnMutateResult>(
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getEventsExploreQueryKey(
  options?: Parameters<typeof client.events.explore.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/explore', keyArgs] as const
}

export function getEventsExploreQueryOptions(
  options?: Parameters<typeof client.events.explore.get>[0],
) {
  return {
    queryKey: getEventsExploreQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.explore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsExplore<
  TData = Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.explore.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.explore.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsExploreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.explore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsExploreQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.explore.get({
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

export function getEventIdsQueryKey(options: Parameters<typeof client.event_ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['event_ids', '/event_ids', keyArgs] as const
}

export function getEventIdsQueryOptions(options: Parameters<typeof client.event_ids.get>[0]) {
  return {
    queryKey: getEventIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.event_ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventIds<
  TData = Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.event_ids.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.event_ids.get>>, { error: null }>['data'],
          ReturnType<typeof getEventIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.event_ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.event_ids.get({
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

export function getEventsSearchQueryKey(options?: Parameters<typeof client.events.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/search', keyArgs] as const
}

export function getEventsSearchQueryOptions(
  options?: Parameters<typeof client.events.search.get>[0],
) {
  return {
    queryKey: getEventsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsSearch<
  TData = Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.search.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.search.get({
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

export function getEventsSummaryQueryKey(
  options?: Parameters<typeof client.events.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/summary', keyArgs] as const
}

export function getEventsSummaryQueryOptions(
  options?: Parameters<typeof client.events.summary.get>[0],
) {
  return {
    queryKey: getEventsSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsSummary<
  TData = Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.summary.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.summary.get({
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

export function getEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{event_id}', toValue(params)] as const
}

export function getEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteEventsEventIdMutationKey() {
  return ['events', '/events/{event_id}', 'DELETE'] as const
}

export function getDeleteEventsEventIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsEventIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).plus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEventIdPlus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['plus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEventIdPlusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).false_positive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventsEventIdFalsePositive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['false_positive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventsEventIdFalsePositiveMutationOptions<TError, TOnMutateResult>(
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

export function getPostEventsEventIdSubLabelMutationKey() {
  return ['events', '/events/{event_id}/sub_label', 'POST'] as const
}

export function getPostEventsEventIdSubLabelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['sub_label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).sub_label.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEventIdSubLabel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['sub_label']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEventIdSubLabelMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
        .events(toValue(params))
        .recognized_license_plate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEventIdRecognizedLicensePlate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.events>['recognized_license_plate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEventIdRecognizedLicensePlateMutationOptions<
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

export function getPostEventsEventIdAttributesMutationKey() {
  return ['events', '/events/{event_id}/attributes', 'POST'] as const
}

export function getPostEventsEventIdAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEventIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['attributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEventIdAttributesMutationOptions<TError, TOnMutateResult>(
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

export function getPostEventsEventIdDescriptionMutationKey() {
  return ['events', '/events/{event_id}/description', 'POST'] as const
}

export function getPostEventsEventIdDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['description']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).description.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsEventIdDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['description']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsEventIdDescriptionMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client
        .events(toValue(params))
        .description.regenerate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventsEventIdDescriptionRegenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.events>['description']['regenerate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventsEventIdDescriptionRegenerateMutationOptions<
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

export function usePostDescriptionGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.description.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDescriptionGenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteEventsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.events.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.delete>[0]
            options?: Parameters<typeof client.events.delete>[1]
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
  const mutationDefaults = getDeleteEventsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.events>>[0]>,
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
      const { data, error } = await client
        .events(toValue(params))(toValue(params2))
        .create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsCameraNameLabelCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.events>>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.events>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsCameraNameLabelCreateMutationOptions<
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

export function getPutEventsEventIdEndMutationKey() {
  return ['events', '/events/{event_id}/end', 'PUT'] as const
}

export function getPutEventsEventIdEndMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['end']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>) {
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
      const { data, error } = await client.events(toValue(params)).end.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEventsEventIdEnd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['end']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEventsEventIdEndMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTriggerEmbedding<
  TError = Exclude<Awaited<ReturnType<typeof client.trigger.embedding.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTriggerEmbeddingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.trigger.embedding>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trigger.embedding>>[0]>,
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
      const { data, error } = await client.trigger
        .embedding(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTriggerEmbeddingCameraNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.trigger.embedding>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trigger.embedding>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTriggerEmbeddingCameraNameNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.trigger.embedding>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trigger.embedding>>[0]>,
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
      const { data, error } = await client.trigger
        .embedding(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTriggerEmbeddingCameraNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.trigger.embedding>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.trigger.embedding>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.trigger.embedding>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTriggerEmbeddingCameraNameNameMutationOptions<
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

export function getTriggersStatusCameraNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.triggers.status>[0]>,
) {
  return ['triggers', '/triggers/status/{camera_name}', toValue(params)] as const
}

export function getTriggersStatusCameraNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.triggers.status>[0]>,
  options?: Parameters<ReturnType<typeof client.triggers.status>['get']>[0],
) {
  return {
    queryKey: computed(() => getTriggersStatusCameraNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.triggers
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTriggersStatusCameraName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.triggers.status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.triggers.status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTriggersStatusCameraNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.triggers.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTriggersStatusCameraNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.triggers
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCameraNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}', toValue(params), keyArgs] as const
}

export function getCameraNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraName<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getCameraNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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

export function getCameraNamePtzInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{camera_name}', '/{camera_name}/ptz/info', toValue(params)] as const
}

export function getCameraNamePtzInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['ptz']['info']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNamePtzInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).ptz.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNamePtzInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['ptz']['info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNamePtzInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['ptz']['info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNamePtzInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).ptz.info.get({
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

export function getPostCameraNamePlusFrameTimeMutationKey() {
  return ['{camera_name}', '/{camera_name}/plus/{frame_time}', 'POST'] as const
}

export function getPostCameraNamePlusFrameTimeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['plus']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['plus']>[0]>,
) {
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
      const { data, error } = await client(toValue(params))
        .plus(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCameraNamePlusFrameTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['plus']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['plus']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCameraNamePlusFrameTimeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getCameraNameStartStartTsEndEndTsClipMp4QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
) {
  return [
    '{camera_name}',
    '/{camera_name}/start/{start_ts}/end/{end_ts}/clip.mp4',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCameraNameStartStartTsEndEndTsClipMp4QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCameraNameStartStartTsEndEndTsClipMp4QueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        ['clip.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameStartStartTsEndEndTsClipMp4<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameStartStartTsEndEndTsClipMp4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['clip.mp4']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCameraNameStartStartTsEndEndTsClipMp4QueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          ['clip.mp4'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVodCameraNameStartStartTsEndEndTsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vod>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vod',
    '/vod/{camera_name}/start/{start_ts}/end/{end_ts}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVodCameraNameStartStartTsEndEndTsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vod>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVodCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vod(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVodCameraNameStartStartTsEndEndTs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vod>['start']>['end']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVodCameraNameStartStartTsEndEndTsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vod>['start']>['end']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVodCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vod(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVodYearMonthDayHourCameraNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0]>,
) {
  return [
    'vod',
    '/vod/{year_month}/{day}/{hour}/{camera_name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getVodYearMonthDayHourCameraNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVodYearMonthDayHourCameraNameQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vod(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVodYearMonthDayHourCameraName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVodYearMonthDayHourCameraNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVodYearMonthDayHourCameraNameQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vod(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVodYearMonthDayHourCameraNameTzNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0]>,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>[0]
  >,
) {
  return [
    'vod',
    '/vod/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getVodYearMonthDayHourCameraNameTzNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0]>,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVodYearMonthDayHourCameraNameTzNameQueryKey(params, params2, params3, params4, params5),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vod(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))(
          toValue(params5),
        )
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVodYearMonthDayHourCameraNameTzName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>[0]>,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVodYearMonthDayHourCameraNameTzNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVodYearMonthDayHourCameraNameTzNameQueryKey(params, params2, params3, params4, params5),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vod(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))(
            toValue(params5),
          )
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVodEventEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vod.event>[0]>,
  options?: Parameters<ReturnType<typeof client.vod.event>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vod', '/vod/event/{event_id}', toValue(params), keyArgs] as const
}

export function getVodEventEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vod.event>[0]>,
  options?: Parameters<ReturnType<typeof client.vod.event>['get']>[0],
) {
  return {
    queryKey: computed(() => getVodEventEventIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vod
        .event(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVodEventEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vod.event>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vod.event>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVodEventEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vod.event>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVodEventEventIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vod
          .event(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVodClipCameraNameStartStartTsEndEndTsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vod.clip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod.clip>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>[0]
  >,
) {
  return [
    'vod',
    '/vod/clip/{camera_name}/start/{start_ts}/end/{end_ts}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getVodClipCameraNameStartStartTsEndEndTsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vod.clip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod.clip>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVodClipCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vod
        .clip(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVodClipCameraNameStartStartTsEndEndTs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.vod.clip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod.clip>['start']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVodClipCameraNameStartStartTsEndEndTsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vod.clip>['start']>['end']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVodClipCameraNameStartStartTsEndEndTsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vod
          .clip(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVodCameraNameStreamStartStartTsEndEndTsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>['start']>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vod',
    '/vod/{camera_name}/{stream}/start/{start_ts}/end/{end_ts}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getVodCameraNameStreamStartStartTsEndEndTsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>['start']>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVodCameraNameStreamStartStartTsEndEndTsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vod(toValue(params))(toValue(params2))
        .start(toValue(params3))
        .end(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVodCameraNameStreamStartStartTsEndEndTs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.vod>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vod>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.vod>>['start']>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getVodCameraNameStreamStartStartTsEndEndTsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vod>>['start']>['end']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVodCameraNameStreamStartStartTsEndEndTsQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vod(toValue(params))(toValue(params2))
          .start(toValue(params3))
          .end(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsEventIdSnapshotJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['snapshot.jpg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}/snapshot.jpg', toValue(params), keyArgs] as const
}

export function getEventsEventIdSnapshotJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['snapshot.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdSnapshotJpgQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        ['snapshot.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventIdSnapshotJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['snapshot.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdSnapshotJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['snapshot.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdSnapshotJpgQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          ['snapshot.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCameraNameGridJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['grid.jpg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/grid.jpg', toValue(params), keyArgs] as const
}

export function getCameraNameGridJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['grid.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameGridJpgQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['grid.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameGridJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['grid.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameGridJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['grid.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameGridJpgQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['grid.jpg'].get({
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

export function getDeleteCameraNameRegionGridMutationKey() {
  return ['{camera_name}', '/{camera_name}/region_grid', 'DELETE'] as const
}

export function getDeleteCameraNameRegionGridMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['region_grid']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).region_grid.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCameraNameRegionGrid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['region_grid']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCameraNameRegionGridMutationOptions<TError, TOnMutateResult>(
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

export function getEventsEventIdSnapshotCleanWebpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}/snapshot-clean.webp', toValue(params), keyArgs] as const
}

export function getEventsEventIdSnapshotCleanWebpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdSnapshotCleanWebpQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        ['snapshot-clean.webp'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventIdSnapshotCleanWebp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdSnapshotCleanWebpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['snapshot-clean.webp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdSnapshotCleanWebpQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          ['snapshot-clean.webp'].get({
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

export function getEventsEventIdClipMp4QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['clip.mp4']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}/clip.mp4', toValue(params), keyArgs] as const
}

export function getEventsEventIdClipMp4QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['clip.mp4']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdClipMp4QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        ['clip.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventIdClipMp4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdClipMp4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['clip.mp4']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdClipMp4QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          ['clip.mp4'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReviewReviewIdClipMp4QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: Parameters<ReturnType<typeof client.review>['clip.mp4']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/{review_id}/clip.mp4', toValue(params), keyArgs] as const
}

export function getReviewReviewIdClipMp4QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: Parameters<ReturnType<typeof client.review>['clip.mp4']['get']>[0],
) {
  return {
    queryKey: computed(() => getReviewReviewIdClipMp4QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .review(toValue(params))
        ['clip.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReviewReviewIdClipMp4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewReviewIdClipMp4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review>['clip.mp4']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReviewReviewIdClipMp4QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .review(toValue(params))
          ['clip.mp4'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsEventIdPreviewGifQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
) {
  return ['events', '/events/{event_id}/preview.gif', toValue(params)] as const
}

export function getEventsEventIdPreviewGifQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: Parameters<ReturnType<typeof client.events>['preview.gif']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsEventIdPreviewGifQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .events(toValue(params))
        ['preview.gif'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventIdPreviewGif<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['preview.gif']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventIdPreviewGifQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['preview.gif']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsEventIdPreviewGifQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .events(toValue(params))
          ['preview.gif'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCameraNameStartStartTsEndEndTsPreviewGifQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{camera_name}',
    '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.gif',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCameraNameStartStartTsEndEndTsPreviewGifQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCameraNameStartStartTsEndEndTsPreviewGifQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        ['preview.gif'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameStartStartTsEndEndTsPreviewGif<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getCameraNameStartStartTsEndEndTsPreviewGifQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.gif']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCameraNameStartStartTsEndEndTsPreviewGifQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          ['preview.gif'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{camera_name}',
    '/{camera_name}/start/{start_ts}/end/{end_ts}/preview.mp4',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getCameraNameStartStartTsEndEndTsPreviewMp4QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .start(toValue(params2))
        .end(toValue(params3))
        ['preview.mp4'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameStartStartTsEndEndTsPreviewMp4<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['start']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['start']>['end']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['start']>['end']>['preview.mp4']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCameraNameStartStartTsEndEndTsPreviewMp4QueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .start(toValue(params2))
          .end(toValue(params3))
          ['preview.mp4'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReviewEventIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: Parameters<ReturnType<typeof client.review>['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['review', '/review/{event_id}/preview', toValue(params), keyArgs] as const
}

export function getReviewEventIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: Parameters<ReturnType<typeof client.review>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getReviewEventIdPreviewQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .review(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReviewEventIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewEventIdPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.review>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReviewEventIdPreviewQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .review(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewFileNameThumbnailWebpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
) {
  return ['preview', '/preview/{file_name}/thumbnail.webp', toValue(params)] as const
}

export function getPreviewFileNameThumbnailWebpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: Parameters<ReturnType<typeof client.preview>['thumbnail.webp']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreviewFileNameThumbnailWebpQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        ['thumbnail.webp'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewFileNameThumbnailWebp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.webp']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewFileNameThumbnailWebpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['thumbnail.webp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreviewFileNameThumbnailWebpQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          ['thumbnail.webp'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPreviewFileNameThumbnailJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
) {
  return ['preview', '/preview/{file_name}/thumbnail.jpg', toValue(params)] as const
}

export function getPreviewFileNameThumbnailJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: Parameters<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getPreviewFileNameThumbnailJpgQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .preview(toValue(params))
        ['thumbnail.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePreviewFileNameThumbnailJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.preview>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPreviewFileNameThumbnailJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.preview>['thumbnail.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPreviewFileNameThumbnailJpgQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .preview(toValue(params))
          ['thumbnail.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCameraNameLabelThumbnailJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{camera_name}',
    '/{camera_name}/{label}/thumbnail.jpg',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCameraNameLabelThumbnailJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameLabelThumbnailJpgQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))['thumbnail.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameLabelThumbnailJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameLabelThumbnailJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['thumbnail.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameLabelThumbnailJpgQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))[
          'thumbnail.jpg'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCameraNameLabelBestJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{camera_name}',
    '/{camera_name}/{label}/best.jpg',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCameraNameLabelBestJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameLabelBestJpgQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))['best.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameLabelBestJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameLabelBestJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['best.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameLabelBestJpgQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))['best.jpg'].get({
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

export function getCameraNameLabelClipMp4QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{camera_name}',
    '/{camera_name}/{label}/clip.mp4',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCameraNameLabelClipMp4QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameLabelClipMp4QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))['clip.mp4'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameLabelClipMp4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameLabelClipMp4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['clip.mp4']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameLabelClipMp4QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))['clip.mp4'].get({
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

export function getCameraNameLabelSnapshotJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{camera_name}',
    '/{camera_name}/{label}/snapshot.jpg',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCameraNameLabelSnapshotJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameLabelSnapshotJpgQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))['snapshot.jpg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameLabelSnapshotJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameLabelSnapshotJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['snapshot.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameLabelSnapshotJpgQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))['snapshot.jpg'].get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).search.motion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCameraNameSearchMotion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['search']['motion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCameraNameSearchMotionMutationOptions<TError, TOnMutateResult>(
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

export function getCameraNameSearchMotionJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['search']['motion']>[0]>,
) {
  return [
    '{camera_name}',
    '/{camera_name}/search/motion/{job_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCameraNameSearchMotionJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['search']['motion']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameSearchMotionJobIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .search.motion(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameSearchMotionJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['search']['motion']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameSearchMotionJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['search']['motion']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameSearchMotionJobIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .search.motion(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['search']['motion']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .search.motion(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCameraNameSearchMotionJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['search']['motion']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['search']['motion']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCameraNameSearchMotionJobIdCancelMutationOptions<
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

export function getRecordingsStorageQueryKey() {
  return ['recordings', '/recordings/storage'] as const
}

export function getRecordingsStorageQueryOptions(
  options?: Parameters<typeof client.recordings.storage.get>[0],
) {
  return {
    queryKey: getRecordingsStorageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recordings.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecordingsStorage<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.storage.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recordings.storage.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recordings.storage.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordingsStorageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecordingsStorageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recordings.storage.get({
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

export function getRecordingsSummaryQueryKey(
  options?: Parameters<typeof client.recordings.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings/summary', keyArgs] as const
}

export function getRecordingsSummaryQueryOptions(
  options?: Parameters<typeof client.recordings.summary.get>[0],
) {
  return {
    queryKey: getRecordingsSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recordings.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecordingsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recordings.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recordings.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordingsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecordingsSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recordings.summary.get({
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

export function getCameraNameRecordingsSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['recordings']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/recordings/summary', toValue(params), keyArgs] as const
}

export function getCameraNameRecordingsSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['recordings']['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameRecordingsSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).recordings.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameRecordingsSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameRecordingsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recordings']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameRecordingsSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).recordings.summary.get({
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

export function getCameraNameRecordingsCoverageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['recordings']['coverage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/recordings/coverage', toValue(params), keyArgs] as const
}

export function getCameraNameRecordingsCoverageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['recordings']['coverage']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameRecordingsCoverageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).recordings.coverage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameRecordingsCoverage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['coverage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameRecordingsCoverageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['recordings']['coverage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameRecordingsCoverageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).recordings.coverage.get({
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

export function getCameraNameRecordingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['recordings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{camera_name}', '/{camera_name}/recordings', toValue(params), keyArgs] as const
}

export function getCameraNameRecordingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['recordings']['get']>[0],
) {
  return {
    queryKey: computed(() => getCameraNameRecordingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).recordings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCameraNameRecordings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recordings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCameraNameRecordingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recordings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCameraNameRecordingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).recordings.get({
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

export function getRecordingsUnavailableQueryKey(
  options?: Parameters<typeof client.recordings.unavailable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recordings', '/recordings/unavailable', keyArgs] as const
}

export function getRecordingsUnavailableQueryOptions(
  options?: Parameters<typeof client.recordings.unavailable.get>[0],
) {
  return {
    queryKey: getRecordingsUnavailableQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recordings.unavailable.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecordingsUnavailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.recordings.unavailable.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recordings.unavailable.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recordings.unavailable.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recordings.unavailable.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecordingsUnavailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recordings.unavailable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecordingsUnavailableQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recordings.unavailable.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.recordings.start>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recordings.start>['end']>[0]>,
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
        .start(toValue(params))
        .end(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecordingsStartStartEndEnd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.recordings.start>['end']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recordings.start>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.recordings.start>['end']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecordingsStartStartEndEndMutationOptions<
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

export function usePostDebugReplayStart<
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDebugReplayStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostDebugReplayStartFromExport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.debug_replay.start_from_export.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDebugReplayStartFromExportMutationOptions<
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

export function getDebugReplayStatusQueryKey() {
  return ['debug_replay', '/debug_replay/status'] as const
}

export function getDebugReplayStatusQueryOptions(
  options?: Parameters<typeof client.debug_replay.status.get>[0],
) {
  return {
    queryKey: getDebugReplayStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug_replay.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDebugReplayStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug_replay.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug_replay.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug_replay.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugReplayStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug_replay.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugReplayStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug_replay.status.get({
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

export function usePostDebugReplayStop<
  TError = Exclude<Awaited<ReturnType<typeof client.debug_replay.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDebugReplayStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
