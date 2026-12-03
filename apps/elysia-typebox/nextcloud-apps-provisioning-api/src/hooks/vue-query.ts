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

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpCloudAppsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/apps', keyArgs] as const
}

export function getOcsV2PhpCloudAppsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.apps.get({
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

export function getOcsV2PhpCloudAppsAppQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/apps/{app}', toValue(params)] as const
}

export function getOcsV2PhpCloudAppsAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudAppsAppQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudAppsAppQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudAppsAppQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .apps(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']>[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['post']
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .apps(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['apps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['apps']>['delete']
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}/subadmins', toValue(params)] as const
}

export function getOcsV2PhpCloudGroupsGroupIdSubadminsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(toValue(params))
        .subadmins.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['subadmins']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdSubadminsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .groups(toValue(params))
          .subadmins.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getOcsV2PhpCloudGroupsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.groups.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}', toValue(params)] as const
}

export function getOcsV2PhpCloudGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOcsV2PhpCloudUsersRecentQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUsersRecentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.recent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersRecentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['recent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUsersRecentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.users.recent.get({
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

export function getOcsV2PhpCloudUsersUserIdSubadminsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/subadmins', toValue(params)] as const
}

export function getOcsV2PhpCloudUsersUserIdSubadminsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudUsersUserIdSubadminsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .subadmins.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudUsersUserIdSubadminsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .users(toValue(params))
          .subadmins.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.provisioning_api.api.v1.config.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.provisioning_api.api.v1.config.apps.get({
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

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}',
    toValue(params),
  ] as const
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
        .apps(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKeyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.provisioning_api.api.v1.config
          .apps(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >[0]
  >,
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
        .apps(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
    >[0]
  >,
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
        .apps(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['apps']
      >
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
        { mutationFn?: unknown }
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

export function getOcsV2PhpCloudGroupsDetailsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudGroupsDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.groups.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudGroupsDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudGroupsDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.groups.details.get({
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

export function getOcsV2PhpCloudGroupsGroupIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/groups/{groupId}/users', toValue(params)] as const
}

export function getOcsV2PhpCloudGroupsGroupIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(toValue(params))
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .groups(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/cloud/groups/{groupId}/users/details',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['groups']>['users']['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .groups(toValue(params))
        .users.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpCloudGroupsGroupIdUsersDetailsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .groups(toValue(params))
          .users.details.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getOcsV2PhpCloudUsersQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.users.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getOcsV2PhpCloudUsersDetailsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUsersDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUsersDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.users.details.get({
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

export function getOcsV2PhpCloudUsersDisabledQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/cloud/users/disabled', keyArgs] as const
}

export function getOcsV2PhpCloudUsersDisabledQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUsersDisabledQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.users.disabled.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersDisabledQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['users']['disabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUsersDisabledQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.users.disabled.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}', toValue(params)] as const
}

export function getOcsV2PhpCloudUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']>[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['put']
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['patch']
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

export function getOcsV2PhpCloudUserQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.user.get({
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

export function getOcsV2PhpCloudUserFieldsQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/user/fields'] as const
}

export function getOcsV2PhpCloudUserFieldsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUserFieldsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user.fields.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUserFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUserFieldsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.user.fields.get({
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

export function getOcsV2PhpCloudUserFieldsUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/user/fields/{userId}', toValue(params)] as const
}

export function getOcsV2PhpCloudUserFieldsUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudUserFieldsUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user
        .fields(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['fields']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUserFieldsUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudUserFieldsUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.user
          .fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudUserAppsQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/user/apps'] as const
}

export function getOcsV2PhpCloudUserAppsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudUserAppsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.user.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUserAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['user']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudUserAppsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.user.apps.get({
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>[0]
  >,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['wipe']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['enable']['put']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/groups', toValue(params)] as const
}

export function getOcsV2PhpCloudUsersUserIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudUsersUserIdGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .groups.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudUsersUserIdGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .users(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/groups/details', toValue(params)] as const
}

export function getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['groups']['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .groups.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudUsersUserIdGroupsDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .users(toValue(params))
          .groups.details.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/cloud/users/{userId}/subadmins/details', toValue(params)] as const
}

export function getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['cloud']['users']>['subadmins']['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .users(toValue(params))
        .subadmins.details.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpCloudUsersUserIdSubadminsDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .users(toValue(params))
          .subadmins.details.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['cloud']['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
      >
    >[0]
  >,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
      >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
      >
    >[0]
  >,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
      >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >[0]
  >,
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
    >[0]
  >,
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['provisioning_api']['api']['v1']['config']['users']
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
        { mutationFn?: unknown }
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
