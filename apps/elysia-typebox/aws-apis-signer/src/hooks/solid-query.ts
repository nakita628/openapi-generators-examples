import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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
  params: Parameters<(typeof client)['signing-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'signing-profiles',
    '/signing-profiles/{profileName}/permissions',
    params,
    keyArgs,
  ] as const
}

export function getSigningProfilesProfileNamePermissionsQueryOptions<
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
  params: Parameters<(typeof client)['signing-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigningProfilesProfileNamePermissionsQueryKey>
  >({
    queryKey: getSigningProfilesProfileNamePermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-profiles'](params).permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningProfilesProfileNamePermissions<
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
  params: () => Parameters<(typeof client)['signing-profiles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningProfilesProfileNamePermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSigningProfilesProfileNamePermissionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client)['signing-profiles']>[0]) {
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
      const { data, error } = await client['signing-profiles'](params).permissions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostSigningProfilesProfileNamePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['signing-profiles']>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['signing-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSigningProfilesProfileNamePermissionsMutationOptions<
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

export function getSigningProfilesProfileNameQueryKey(
  params: Parameters<(typeof client)['signing-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-profiles', '/signing-profiles/{profileName}', params, keyArgs] as const
}

export function getSigningProfilesProfileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['signing-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigningProfilesProfileNameQueryKey>
  >({
    queryKey: getSigningProfilesProfileNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-profiles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningProfilesProfileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['signing-profiles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningProfilesProfileNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-profiles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSigningProfilesProfileNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client)['signing-profiles']>[0]) {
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
      const { data, error } = await client['signing-profiles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSigningProfilesProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['signing-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSigningProfilesProfileNameMutationOptions<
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

export function getDeleteSigningProfilesProfileNameMutationKey() {
  return ['signing-profiles', '/signing-profiles/{profileName}', 'DELETE'] as const
}

export function getDeleteSigningProfilesProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['signing-profiles']>[0]) {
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
      const { data, error } = await client['signing-profiles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSigningProfilesProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['signing-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSigningProfilesProfileNameMutationOptions<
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

export function getSigningJobsJobIdQueryKey(
  params: Parameters<(typeof client)['signing-jobs']>[0],
) {
  return ['signing-jobs', '/signing-jobs/{jobId}', params] as const
}

export function getSigningJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['signing-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['signing-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigningJobsJobIdQueryKey>
  >({
    queryKey: getSigningJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['signing-jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningJobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigningJobsJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSigningPlatformsPlatformIdQueryKey(
  params: Parameters<(typeof client)['signing-platforms']>[0],
) {
  return ['signing-platforms', '/signing-platforms/{platformId}', params] as const
}

export function getSigningPlatformsPlatformIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['signing-platforms']>[0],
  options?: Parameters<ReturnType<(typeof client)['signing-platforms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigningPlatformsPlatformIdQueryKey>
  >({
    queryKey: getSigningPlatformsPlatformIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-platforms'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningPlatformsPlatformId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['signing-platforms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['signing-platforms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningPlatformsPlatformIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['signing-platforms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSigningPlatformsPlatformIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSigningJobsQueryKey(
  options?: Parameters<(typeof client)['signing-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-jobs', '/signing-jobs', keyArgs] as const
}

export function getSigningJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['signing-jobs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigningJobsQueryKey>
  >({
    queryKey: getSigningJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['signing-jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigningJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSigningJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-jobs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSigningJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSigningPlatformsQueryKey(
  options?: Parameters<(typeof client)['signing-platforms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-platforms', '/signing-platforms', keyArgs] as const
}

export function getSigningPlatformsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['signing-platforms']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigningPlatformsQueryKey>
  >({
    queryKey: getSigningPlatformsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-platforms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningPlatforms<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-platforms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningPlatformsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['signing-platforms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigningPlatformsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSigningProfilesQueryKey(
  options?: Parameters<(typeof client)['signing-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signing-profiles', '/signing-profiles', keyArgs] as const
}

export function getSigningProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['signing-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSigningProfilesQueryKey>
  >({
    queryKey: getSigningProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['signing-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSigningProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['signing-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigningProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['signing-profiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigningProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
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
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client)['signing-jobs']>[0]) {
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
      const { data, error } = await client['signing-jobs'](params).revoke.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSigningJobsJobIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-jobs']>['revoke']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['signing-jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSigningJobsJobIdRevokeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client)['signing-profiles']>[0]) {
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
      const { data, error } = await client['signing-profiles'](params).revoke.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSigningProfilesProfileNameRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['signing-profiles']>['revoke']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['signing-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSigningProfilesProfileNameRevokeMutationOptions<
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
