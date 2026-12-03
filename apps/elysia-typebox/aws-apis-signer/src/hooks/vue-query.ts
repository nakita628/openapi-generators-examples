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

export function getSigningJobsKey() {
  return ['signing-jobs'] as const
}

export function getSigningPlatformsKey() {
  return ['signing-platforms'] as const
}

export function getSigningProfilesKey() {
  return ['signing-profiles'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getSigningProfilesProfileNamePermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'signing-profiles',
    '/signing-profiles/{profileName}/permissions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSigningProfilesProfileNamePermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getSigningProfilesProfileNamePermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-profiles'](toValue(params)).permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningProfilesProfileNamePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningProfilesProfileNamePermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSigningProfilesProfileNamePermissionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-profiles'](toValue(params)).permissions.get({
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

export function getPostSigningProfilesProfileNamePermissionsMutationKey() {
  return ['signing-profiles', '/signing-profiles/{profileName}/permissions', 'POST'] as const
}

export function getPostSigningProfilesProfileNamePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['signing-profiles']>['permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSigningProfilesProfileNamePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['signing-profiles'](toValue(params)).permissions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSigningProfilesProfileNamePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['signing-profiles']>['permissions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['signing-profiles']>['permissions']['post']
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
  const mutationDefaults = getPostSigningProfilesProfileNamePermissionsMutationOptions<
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

export function getSigningProfilesProfileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-profiles', '/signing-profiles/{profileName}', toValue(params), keyArgs] as const
}

export function getSigningProfilesProfileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSigningProfilesProfileNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-profiles'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningProfilesProfileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningProfilesProfileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSigningProfilesProfileNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-profiles'](toValue(params)).get({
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

export function getPutSigningProfilesProfileNameMutationKey() {
  return ['signing-profiles', '/signing-profiles/{profileName}', 'PUT'] as const
}

export function getPutSigningProfilesProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['signing-profiles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSigningProfilesProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['signing-profiles'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSigningProfilesProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['signing-profiles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSigningProfilesProfileNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSigningProfilesProfileNameMutationKey() {
  return ['signing-profiles', '/signing-profiles/{profileName}', 'DELETE'] as const
}

export function getDeleteSigningProfilesProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['signing-profiles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSigningProfilesProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['signing-profiles'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSigningProfilesProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['signing-profiles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSigningProfilesProfileNameMutationOptions<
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

export function getSigningJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-jobs']>[0]>,
) {
  return ['signing-jobs', '/signing-jobs/{jobId}', toValue(params)] as const
}

export function getSigningJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-jobs']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['signing-jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSigningJobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-jobs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-jobs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSigningJobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-jobs'](toValue(params)).get({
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

export function getSigningPlatformsPlatformIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-platforms']>[0]>,
) {
  return ['signing-platforms', '/signing-platforms/{platformId}', toValue(params)] as const
}

export function getSigningPlatformsPlatformIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-platforms']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['signing-platforms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSigningPlatformsPlatformIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-platforms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningPlatformsPlatformId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-platforms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningPlatformsPlatformIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-platforms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSigningPlatformsPlatformIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-platforms'](toValue(params)).get({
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

export function getSigningJobsQueryKey(
  options?: Parameters<(typeof client)['signing-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-jobs', '/signing-jobs', keyArgs] as const
}

export function getSigningJobsQueryOptions(
  options?: Parameters<(typeof client)['signing-jobs']['get']>[0],
) {
  return {
    queryKey: getSigningJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['signing-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigningJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-jobs'].get({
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

export function getPostSigningJobsMutationKey() {
  return ['signing-jobs', '/signing-jobs', 'POST'] as const
}

export function getPostSigningJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-jobs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['signing-jobs']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['signing-jobs']['post']>[0]
      options?: Parameters<(typeof client)['signing-jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSigningJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['signing-jobs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSigningJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-jobs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-jobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['signing-jobs']['post']>[0]
            options?: Parameters<(typeof client)['signing-jobs']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSigningJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSigningPlatformsQueryKey(
  options?: Parameters<(typeof client)['signing-platforms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-platforms', '/signing-platforms', keyArgs] as const
}

export function getSigningPlatformsQueryOptions(
  options?: Parameters<(typeof client)['signing-platforms']['get']>[0],
) {
  return {
    queryKey: getSigningPlatformsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-platforms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningPlatforms<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningPlatformsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['signing-platforms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigningPlatformsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-platforms'].get({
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

export function getSigningProfilesQueryKey(
  options?: Parameters<(typeof client)['signing-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-profiles', '/signing-profiles', keyArgs] as const
}

export function getSigningProfilesQueryOptions(
  options?: Parameters<(typeof client)['signing-profiles']['get']>[0],
) {
  return {
    queryKey: getSigningProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['signing-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSigningProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSigningProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['signing-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSigningProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['signing-profiles'].get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSigningJobsJobIdRevokeMutationKey() {
  return ['signing-jobs', '/signing-jobs/{jobId}/revoke', 'PUT'] as const
}

export function getPutSigningJobsJobIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['signing-jobs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSigningJobsJobIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['signing-jobs'](toValue(params)).revoke.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSigningJobsJobIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSigningJobsJobIdRevokeMutationOptions<TError, TOnMutateResult>(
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

export function getPutSigningProfilesProfileNameRevokeMutationKey() {
  return ['signing-profiles', '/signing-profiles/{profileName}/revoke', 'PUT'] as const
}

export function getPutSigningProfilesProfileNameRevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSigningProfilesProfileNameRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['signing-profiles'](toValue(params)).revoke.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSigningProfilesProfileNameRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['signing-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['signing-profiles']>['revoke']['put']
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
  const mutationDefaults = getPutSigningProfilesProfileNameRevokeMutationOptions<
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
