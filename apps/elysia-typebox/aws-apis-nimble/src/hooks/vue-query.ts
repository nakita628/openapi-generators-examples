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

export function get_20200801Key() {
  return ['2020-08-01'] as const
}

export function get20200801StudiosStudioIdEulaAcceptancesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/eula-acceptances',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdEulaAcceptancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdEulaAcceptancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['eula-acceptances'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdEulaAcceptances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdEulaAcceptancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdEulaAcceptancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['eula-acceptances'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdEulaAcceptancesMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/eula-acceptances', 'POST'] as const
}

export function getPost20200801StudiosStudioIdEulaAcceptancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdEulaAcceptancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['eula-acceptances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdEulaAcceptances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdEulaAcceptancesMutationOptions<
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

export function get20200801StudiosStudioIdLaunchProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdLaunchProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdLaunchProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdLaunchProfilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['launch-profiles'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdLaunchProfilesMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/launch-profiles', 'POST'] as const
}

export function getPost20200801StudiosStudioIdLaunchProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdLaunchProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdLaunchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdLaunchProfilesMutationOptions<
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

export function get20200801StudiosStudioIdStreamingImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStreamingImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdStreamingImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-images'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingImages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStreamingImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStreamingImagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-images'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdStreamingImagesMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-images', 'POST'] as const
}

export function getPost20200801StudiosStudioIdStreamingImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-images'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdStreamingImagesMutationOptions<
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

export function get20200801StudiosStudioIdStreamingSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdStreamingSessionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingSessions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStreamingSessionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-sessions'].get({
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

export function getPost20200801StudiosStudioIdStreamingSessionsMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-sessions', 'POST'] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdStreamingSessionsMutationOptions<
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

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'](toValue(params2))
        .streams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStreams<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['streams']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']['post']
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
    getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsMutationOptions<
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

export function get20200801StudiosQueryKey(
  options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios', keyArgs] as const
}

export function get20200801StudiosQueryOptions(
  options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0],
) {
  return {
    queryKey: get20200801StudiosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01'].studios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200801Studios<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200801StudiosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01'].studios.get({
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

export function getPost20200801StudiosMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios', 'POST'] as const
}

export function getPost20200801StudiosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
      options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01'].studios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801Studios<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
            options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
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
  const mutationDefaults = getPost20200801StudiosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdStudioComponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStudioComponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdStudioComponentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['studio-components'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStudioComponents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStudioComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStudioComponentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['studio-components'].get({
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

export function getPost20200801StudiosStudioIdStudioComponentsMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/studio-components', 'POST'] as const
}

export function getPost20200801StudiosStudioIdStudioComponentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStudioComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['studio-components'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStudioComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdStudioComponentsMutationOptions<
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

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['launch-profiles'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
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
    getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['patch']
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
    getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMutationOptions<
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

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
    >[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .membership(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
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
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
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
                    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                  >['membership']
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
                    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                  >['membership']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']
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
        get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['launch-profiles'](toValue(params2))
          .membership(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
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
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .membership(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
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
                    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                  >['membership']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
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
    getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .membership(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']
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
                    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                  >['membership']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['patch']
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
    getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdMutationOptions<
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

export function get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-images'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStreamingImagesStreamingImageIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-images'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-images'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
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
    getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-images'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['patch']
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
    getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdMutationOptions<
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

export function get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionsSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingSessionsSessionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStreamingSessionsSessionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-sessions'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdStreamingSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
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
    getDelete20200801StudiosStudioIdStreamingSessionsSessionIdMutationOptions<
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

export function get20200801StudiosStudioIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
) {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', toValue(params)] as const
}

export function get20200801StudiosStudioIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200801StudiosStudioIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', 'DELETE'] as const
}

export function getDelete20200801StudiosStudioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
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
  const mutationDefaults = getDelete20200801StudiosStudioIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatch20200801StudiosStudioIdMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', 'PATCH'] as const
}

export function getPatch20200801StudiosStudioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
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
  const mutationDefaults = getPatch20200801StudiosStudioIdMutationOptions<TError, TOnMutateResult>(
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

export function get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['studio-components'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStudioComponentsStudioComponentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['studio-components'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['studio-components'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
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
    getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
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

export function getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    'PATCH',
  ] as const
}

export function getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['studio-components'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatch20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['patch']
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
    getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdMutationOptions<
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

export function get20200801StudiosStudioIdMembershipPrincipalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership/{principalId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdMembershipPrincipalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdMembershipPrincipalIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .membership(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdMembershipPrincipalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdMembershipPrincipalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdMembershipPrincipalIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          .membership(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership/{principalId}',
    'DELETE',
  ] as const
}

export function getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .membership(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200801StudiosStudioIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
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
  const mutationDefaults = getDelete20200801StudiosStudioIdMembershipPrincipalIdMutationOptions<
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

export function get20200801EulasEulaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['eulas']>[0]>,
) {
  return ['2020-08-01', '/2020-08-01/eulas/{eulaId}', toValue(params)] as const
}

export function get20200801EulasEulaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['eulas']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200801EulasEulaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .eulas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801EulasEulaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['eulas']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801EulasEulaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200801EulasEulaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .eulas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/details',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['details']['get']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['launch-profiles'](toValue(params2))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/init#launchProfileProtocolVersions&launchPurpose&platform',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        ['init#launchProfileProtocolVersions&launchPurpose&platform'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['launch-profiles'](toValue(params2))
          ['init#launchProfileProtocolVersions&launchPurpose&platform'].get({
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

export function get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']>[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-session-backups/{backupId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-session-backups'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingSessionBackupsBackupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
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
        get20200801StudiosStudioIdStreamingSessionBackupsBackupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-session-backups'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
      >['streams']
    >[0]
  >,
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams/{streamId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
      >['streams']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
      >['streams']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'](toValue(params2))
        .streams(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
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
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
      >['streams']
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
                    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                  >['streams']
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
                    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                  >['streams']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']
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
        get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-sessions'](toValue(params2))
          .streams(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200801EulasQueryKey(
  options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/eulas', keyArgs] as const
}

export function get20200801EulasQueryOptions(
  options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0],
) {
  return {
    queryKey: get20200801EulasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01'].eulas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200801Eulas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801EulasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200801EulasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01'].eulas.get({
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

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .membership.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']['get']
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
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['launch-profiles'](toValue(params2))
          .membership.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['launch-profiles'](toValue(params2))
        .membership.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['post']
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
    getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipMutationOptions<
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

export function get20200801StudiosStudioIdStreamingSessionBackupsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-session-backups',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdStreamingSessionBackupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200801StudiosStudioIdStreamingSessionBackupsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-session-backups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdStreamingSessionBackups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-08-01']['studios']
                >['streaming-session-backups']['get']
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
                  (typeof client)['2020-08-01']['studios']
                >['streaming-session-backups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdStreamingSessionBackupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200801StudiosStudioIdStreamingSessionBackupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          ['streaming-session-backups'].get({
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

export function get20200801StudiosStudioIdMembershipQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200801StudiosStudioIdMembershipQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200801StudiosStudioIdMembershipQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .membership.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801StudiosStudioIdMembership<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801StudiosStudioIdMembershipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200801StudiosStudioIdMembershipQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .studios(toValue(params))
          .membership.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200801StudiosStudioIdMembershipMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/membership', 'POST'] as const
}

export function getPost20200801StudiosStudioIdMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        .membership.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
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
  const mutationDefaults = getPost20200801StudiosStudioIdMembershipMutationOptions<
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

export function get20200801TagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['tags']>[0]>,
) {
  return ['2020-08-01', '/2020-08-01/tags/{resourceArn}', toValue(params)] as const
}

export function get20200801TagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200801TagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-08-01']
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200801TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200801TagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200801TagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-08-01']
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200801TagsResourceArnMutationKey() {
  return ['2020-08-01', '/2020-08-01/tags/{resourceArn}', 'POST'] as const
}

export function getPost20200801TagsResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['tags']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01'].tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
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
  const mutationDefaults = getPost20200801TagsResourceArnMutationOptions<TError, TOnMutateResult>(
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

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/start',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['start']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'](toValue(params2))
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['start']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['start']['post']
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
    getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartMutationOptions<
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

export function getPut20200801StudiosStudioIdSsoConfigurationMutationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/sso-configuration', 'PUT'] as const
}

export function getPut20200801StudiosStudioIdSsoConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200801StudiosStudioIdSsoConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['sso-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200801StudiosStudioIdSsoConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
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
  const mutationDefaults = getPut20200801StudiosStudioIdSsoConfigurationMutationOptions<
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

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/stop',
    'POST',
  ] as const
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-08-01']
        .studios(toValue(params))
        ['streaming-sessions'](toValue(params2))
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-08-01']['studios']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
                >['stop']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['stop']['post']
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
    getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopMutationOptions<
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
