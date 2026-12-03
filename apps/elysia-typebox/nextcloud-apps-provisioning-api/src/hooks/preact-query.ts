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

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpCloudAppsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/apps', keyArgs] as const
}

export function getOcsV2PhpCloudAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudAppsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudApps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudApps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOcsV2PhpCloudAppsAppQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/apps/{app}', params] as const
}

export function getOcsV2PhpCloudAppsAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudAppsAppQueryKey>
  >({
    queryKey: getOcsV2PhpCloudAppsAppQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .apps(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudAppsApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudAppsAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudAppsAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudAppsApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudAppsAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudAppsAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudAppsAppMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/apps/{app}', 'POST'] as const
}

export function getPostOcsV2PhpCloudAppsAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudAppsAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.apps(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudAppsApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>[0]
          options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpCloudAppsAppMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOcsV2PhpCloudAppsAppMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/apps/{app}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpCloudAppsAppMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCloudAppsAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.apps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpCloudAppsApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpCloudAppsAppMutationOptions<TError, TOnMutateResult>(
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

export function getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}/subadmins', params] as const
}

export function getOcsV2PhpCloudGroupsGroupIdSubadminsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(params)
        .subadmins.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudGroupsGroupIdSubadmins<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdSubadminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudGroupsGroupIdSubadmins<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdSubadminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudGroupsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/groups', keyArgs] as const
}

export function getOcsV2PhpCloudGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudGroupsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudGroupsMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/groups', 'POST'] as const
}

export function getPostOcsV2PhpCloudGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>[0]
          options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpCloudGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudGroupsGroupIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}', params] as const
}

export function getOcsV2PhpCloudGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdQueryKey>
  >({
    queryKey: getOcsV2PhpCloudGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpCloudGroupsGroupIdMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}', 'PUT'] as const
}

export function getPutOcsV2PhpCloudGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCloudGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpCloudGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']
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
  const mutationDefaults = getPutOcsV2PhpCloudGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOcsV2PhpCloudGroupsGroupIdMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpCloudGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCloudGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpCloudGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpCloudGroupsGroupIdMutationOptions<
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

export function getOcsV2PhpCloudUsersRecentQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/users/recent', keyArgs] as const
}

export function getOcsV2PhpCloudUsersRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersRecentQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersRecentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUsersRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersRecent<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUsersRecentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOcsV2PhpCloudUsersUserIdSubadminsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/subadmins', params] as const
}

export function getOcsV2PhpCloudUsersUserIdSubadminsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersUserIdSubadminsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .subadmins.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersUserIdSubadmins<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdSubadminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersUserIdSubadmins<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdSubadminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudUsersUserIdSubadminsMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/subadmins', 'POST'] as const
}

export function getPostOcsV2PhpCloudUsersUserIdSubadminsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudUsersUserIdSubadminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .subadmins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudUsersUserIdSubadmins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['post']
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
  const mutationDefaults = getPostOcsV2PhpCloudUsersUserIdSubadminsMutationOptions<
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

export function getDeleteOcsV2PhpCloudUsersUserIdSubadminsMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/subadmins', 'DELETE'] as const
}

export function getDeleteOcsV2PhpCloudUsersUserIdSubadminsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCloudUsersUserIdSubadminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .subadmins.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpCloudUsersUserIdSubadmins<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpCloudUsersUserIdSubadminsMutationOptions<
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

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps'] as const
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.provisioning_api.api.v1.config.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsProvisioningApiApiV1ConfigApps<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsProvisioningApiApiV1ConfigApps<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}', params] as const
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey>
  >({
    queryKey: getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .apps(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsProvisioningApiApiV1ConfigAppsApp<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsProvisioningApiApiV1ConfigAppsApp<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}/{key}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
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
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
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
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey>
  >({
    queryKey: getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .apps(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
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
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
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
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}/{key}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
            >
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .apps(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
              >
            >['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
              >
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
  const mutationDefaults = getPostOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationOptions<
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

export function getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}/{key}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
            >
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
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .apps(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
                >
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
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
              >
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
              >
            >['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyMutationOptions<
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

export function getOcsV2PhpCloudGroupsDetailsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/groups/details', keyArgs] as const
}

export function getOcsV2PhpCloudGroupsDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudGroupsDetailsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudGroupsDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudGroupsDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudGroupsDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudGroupsDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudGroupsDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOcsV2PhpCloudGroupsGroupIdUsersQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}/users', params] as const
}

export function getOcsV2PhpCloudGroupsGroupIdUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersQueryKey>
  >({
    queryKey: getOcsV2PhpCloudGroupsGroupIdUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(params)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudGroupsGroupIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudGroupsGroupIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}/users/details', params, keyArgs] as const
}

export function getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(params)
        .users.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudGroupsGroupIdUsersDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['cloud']['groups']
              >['users']['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudGroupsGroupIdUsersDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['cloud']['groups']
              >['users']['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudUsersQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/users', keyArgs] as const
}

export function getOcsV2PhpCloudUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudUsersMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users', 'POST'] as const
}

export function getPostOcsV2PhpCloudUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['post']>[0]
          options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpCloudUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudUsersDetailsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/users/details', keyArgs] as const
}

export function getOcsV2PhpCloudUsersDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersDetailsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUsersDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersDetails<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUsersDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOcsV2PhpCloudUsersDisabledQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/users/disabled', keyArgs] as const
}

export function getOcsV2PhpCloudUsersDisabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersDisabledQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersDisabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.disabled.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersDisabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersDisabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUsersDisabledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersDisabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersDisabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUsersDisabledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudUsersSearchByPhoneMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/search/by-phone', 'POST'] as const
}

export function getPostOcsV2PhpCloudUsersSearchByPhoneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudUsersSearchByPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.search['by-phone'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudUsersSearchByPhone<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']>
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
            ReturnType<
              (typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['cloud']['users']['search']['by-phone']['post']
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
  const mutationDefaults = getPostOcsV2PhpCloudUsersSearchByPhoneMutationOptions<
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

export function getOcsV2PhpCloudUsersUserIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}', params] as const
}

export function getOcsV2PhpCloudUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersUserIdQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpCloudUsersUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}', 'PUT'] as const
}

export function getPutOcsV2PhpCloudUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCloudUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpCloudUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>[0]
          options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpCloudUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOcsV2PhpCloudUsersUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpCloudUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCloudUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpCloudUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpCloudUsersUserIdMutationOptions<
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

export function getPatchOcsV2PhpCloudUsersUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}', 'PATCH'] as const
}

export function getPatchOcsV2PhpCloudUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOcsV2PhpCloudUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOcsV2PhpCloudUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']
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
  const mutationDefaults = getPatchOcsV2PhpCloudUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getOcsV2PhpCloudUserQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/user'] as const
}

export function getOcsV2PhpCloudUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUserQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOcsV2PhpCloudUserFieldsQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/user/fields'] as const
}

export function getOcsV2PhpCloudUserFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUserFieldsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUserFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user.fields.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUserFields<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUserFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUserFields<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUserFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOcsV2PhpCloudUserFieldsUserIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/user/fields/{userId}', params] as const
}

export function getOcsV2PhpCloudUserFieldsUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUserFieldsUserIdQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUserFieldsUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user
        .fields(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUserFieldsUserId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserFieldsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudUserFieldsUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUserFieldsUserId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserFieldsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudUserFieldsUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudUserAppsQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/user/apps'] as const
}

export function getOcsV2PhpCloudUserAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUserAppsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUserAppsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUserApps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOcsV2PhpCloudUserAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUserApps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUserAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOcsV2PhpCloudUserAppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOcsV2PhpCloudUsersUserIdCollectionNameMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/{collectionName}', 'PUT'] as const
}

export function getPutOcsV2PhpCloudUsersUserIdCollectionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCloudUsersUserIdCollectionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpCloudUsersUserIdCollectionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>['put']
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
  const mutationDefaults = getPutOcsV2PhpCloudUsersUserIdCollectionNameMutationOptions<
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

export function getPostOcsV2PhpCloudUsersUserIdWipeMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/wipe', 'POST'] as const
}

export function getPostOcsV2PhpCloudUsersUserIdWipeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudUsersUserIdWipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .wipe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudUsersUserIdWipe<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']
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
  const mutationDefaults = getPostOcsV2PhpCloudUsersUserIdWipeMutationOptions<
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

export function getPutOcsV2PhpCloudUsersUserIdEnableMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/enable', 'PUT'] as const
}

export function getPutOcsV2PhpCloudUsersUserIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCloudUsersUserIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpCloudUsersUserIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']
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
  const mutationDefaults = getPutOcsV2PhpCloudUsersUserIdEnableMutationOptions<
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

export function getPutOcsV2PhpCloudUsersUserIdDisableMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/disable', 'PUT'] as const
}

export function getPutOcsV2PhpCloudUsersUserIdDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCloudUsersUserIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpCloudUsersUserIdDisable<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['disable']['put']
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
  const mutationDefaults = getPutOcsV2PhpCloudUsersUserIdDisableMutationOptions<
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

export function getOcsV2PhpCloudUsersUserIdGroupsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/groups', params] as const
}

export function getOcsV2PhpCloudUsersUserIdGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersUserIdGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .groups.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersUserIdGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersUserIdGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudUsersUserIdGroupsMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/groups', 'POST'] as const
}

export function getPostOcsV2PhpCloudUsersUserIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudUsersUserIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudUsersUserIdGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['post']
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
  const mutationDefaults = getPostOcsV2PhpCloudUsersUserIdGroupsMutationOptions<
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

export function getDeleteOcsV2PhpCloudUsersUserIdGroupsMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/groups', 'DELETE'] as const
}

export function getDeleteOcsV2PhpCloudUsersUserIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCloudUsersUserIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .groups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpCloudUsersUserIdGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpCloudUsersUserIdGroupsMutationOptions<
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

export function getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/groups/details', params] as const
}

export function getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .groups.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersUserIdGroupsDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['cloud']['users']
              >['groups']['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersUserIdGroupsDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['cloud']['users']
              >['groups']['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/subadmins/details', params] as const
}

export function getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey>
  >({
    queryKey: getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .subadmins.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpCloudUsersUserIdSubadminsDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['cloud']['users']
              >['subadmins']['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpCloudUsersUserIdSubadminsDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['cloud']['users']
              >['subadmins']['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpCloudUsersUserIdWelcomeMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/welcome', 'POST'] as const
}

export function getPostOcsV2PhpCloudUsersUserIdWelcomeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudUsersUserIdWelcomeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(params)
        .welcome.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCloudUsersUserIdWelcome<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['welcome']['post']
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
  const mutationDefaults = getPostOcsV2PhpCloudUsersUserIdWelcomeMutationOptions<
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

export function getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}/{configKey}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
            >
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .users(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
              >
            >['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
              >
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
    getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationOptions<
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

export function getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}/{configKey}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
            >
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
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .users(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
                >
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
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
              >
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
              >
            >['delete']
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
    getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKeyMutationOptions<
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

export function getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}', 'POST'] as const
}

export function getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .users(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
            >['post']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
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
  const mutationDefaults = getPostOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .users(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
            >['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdMutationOptions<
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
