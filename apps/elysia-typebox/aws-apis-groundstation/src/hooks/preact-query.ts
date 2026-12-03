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

export function getAgentKey() {
  return ['agent'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getContactKey() {
  return ['contact'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getDataflowEndpointGroupKey() {
  return ['dataflowEndpointGroup'] as const
}

export function getEphemeridesKey() {
  return ['ephemerides'] as const
}

export function getEphemerisKey() {
  return ['ephemeris'] as const
}

export function getGroundstationKey() {
  return ['groundstation'] as const
}

export function getMinuteUsageKey() {
  return ['minute-usage'] as const
}

export function getMissionprofileKey() {
  return ['missionprofile'] as const
}

export function getSatelliteKey() {
  return ['satellite'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getContactContactIdQueryKey(params: Parameters<typeof client.contact>[0]) {
  return ['contact', '/contact/{contactId}', params] as const
}

export function getContactContactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contact>[0],
  options?: Parameters<ReturnType<typeof client.contact>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactContactIdQueryKey>
  >({
    queryKey: getContactContactIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contact(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contact>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contact>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactContactIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contact>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contact>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactContactIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteContactContactIdMutationKey() {
  return ['contact', '/contact/{contactId}', 'DELETE'] as const
}

export function getDeleteContactContactIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contact>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contact>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contact>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contact>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contact>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactContactId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contact>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contact>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contact>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.contact>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.contact>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactContactIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigQueryKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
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
    queryKey: getConfigQueryKey(options),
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

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConfigMutationKey() {
  return ['config', '/config', 'POST'] as const
}

export function getPostConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.config.post>[0]
      options?: Parameters<typeof client.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.config.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.config.post>[0]
          options?: Parameters<typeof client.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDataflowEndpointGroupQueryKey(
  options?: Parameters<typeof client.dataflowEndpointGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataflowEndpointGroup', '/dataflowEndpointGroup', keyArgs] as const
}

export function getDataflowEndpointGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>['error'], null>,
>(options?: Parameters<typeof client.dataflowEndpointGroup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataflowEndpointGroupQueryKey>
  >({
    queryKey: getDataflowEndpointGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataflowEndpointGroup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataflowEndpointGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataflowEndpointGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataflowEndpointGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataflowEndpointGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataflowEndpointGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataflowEndpointGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataflowEndpointGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataflowEndpointGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataflowEndpointGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDataflowEndpointGroupMutationKey() {
  return ['dataflowEndpointGroup', '/dataflowEndpointGroup', 'POST'] as const
}

export function getPostDataflowEndpointGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataflowEndpointGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataflowEndpointGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dataflowEndpointGroup.post>[0]
      options?: Parameters<typeof client.dataflowEndpointGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataflowEndpointGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataflowEndpointGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDataflowEndpointGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.dataflowEndpointGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataflowEndpointGroup.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.dataflowEndpointGroup.post>[0]
          options?: Parameters<typeof client.dataflowEndpointGroup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDataflowEndpointGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEphemerisMutationKey() {
  return ['ephemeris', '/ephemeris', 'POST'] as const
}

export function getPostEphemerisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ephemeris.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ephemeris.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ephemeris.post>[0]
      options?: Parameters<typeof client.ephemeris.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEphemerisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ephemeris.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEphemeris<
  TError = Exclude<Awaited<ReturnType<typeof client.ephemeris.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ephemeris.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ephemeris.post>[0]
          options?: Parameters<typeof client.ephemeris.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEphemerisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMissionprofileQueryKey(
  options?: Parameters<typeof client.missionprofile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['missionprofile', '/missionprofile', keyArgs] as const
}

export function getMissionprofileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.missionprofile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.missionprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.missionprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.missionprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMissionprofileQueryKey>
  >({
    queryKey: getMissionprofileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.missionprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMissionprofile<
  TData = Extract<Awaited<ReturnType<typeof client.missionprofile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.missionprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.missionprofile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMissionprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.missionprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMissionprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMissionprofile<
  TData = Extract<Awaited<ReturnType<typeof client.missionprofile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.missionprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.missionprofile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMissionprofileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.missionprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMissionprofileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMissionprofileMutationKey() {
  return ['missionprofile', '/missionprofile', 'POST'] as const
}

export function getPostMissionprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.missionprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.missionprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.missionprofile.post>[0]
      options?: Parameters<typeof client.missionprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMissionprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.missionprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMissionprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.missionprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.missionprofile.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.missionprofile.post>[0]
          options?: Parameters<typeof client.missionprofile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMissionprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfigConfigTypeConfigIdQueryKey(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
) {
  return ['config', '/config/{configType}/{configId}', params, params2] as const
}

export function getConfigConfigTypeConfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.config>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigConfigTypeConfigIdQueryKey>
  >({
    queryKey: getConfigConfigTypeConfigIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .config(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConfigConfigTypeConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigConfigTypeConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.config>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfigConfigTypeConfigIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfigConfigTypeConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigConfigTypeConfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.config>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfigConfigTypeConfigIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConfigConfigTypeConfigIdMutationKey() {
  return ['config', '/config/{configType}/{configId}', 'PUT'] as const
}

export function getPutConfigConfigTypeConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigConfigTypeConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConfigConfigTypeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.config>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConfigConfigTypeConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConfigConfigTypeConfigIdMutationKey() {
  return ['config', '/config/{configType}/{configId}', 'DELETE'] as const
}

export function getDeleteConfigConfigTypeConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConfigConfigTypeConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConfigConfigTypeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config>[0],
  params2: Parameters<ReturnType<typeof client.config>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.config>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.config>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConfigConfigTypeConfigIdMutationOptions<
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

export function getDataflowEndpointGroupDataflowEndpointGroupIdQueryKey(
  params: Parameters<typeof client.dataflowEndpointGroup>[0],
) {
  return [
    'dataflowEndpointGroup',
    '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
    params,
  ] as const
}

export function getDataflowEndpointGroupDataflowEndpointGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataflowEndpointGroup>[0],
  options?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataflowEndpointGroupDataflowEndpointGroupIdQueryKey>
  >({
    queryKey: getDataflowEndpointGroupDataflowEndpointGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dataflowEndpointGroup(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDataflowEndpointGroupDataflowEndpointGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataflowEndpointGroup>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataflowEndpointGroupDataflowEndpointGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDataflowEndpointGroupDataflowEndpointGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataflowEndpointGroupDataflowEndpointGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dataflowEndpointGroup>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataflowEndpointGroupDataflowEndpointGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataflowEndpointGroupDataflowEndpointGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDataflowEndpointGroupDataflowEndpointGroupIdMutationKey() {
  return [
    'dataflowEndpointGroup',
    '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteDataflowEndpointGroupDataflowEndpointGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dataflowEndpointGroup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataflowEndpointGroupDataflowEndpointGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataflowEndpointGroup(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataflowEndpointGroupDataflowEndpointGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dataflowEndpointGroup>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dataflowEndpointGroup>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dataflowEndpointGroup>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDataflowEndpointGroupDataflowEndpointGroupIdMutationOptions<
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

export function getEphemerisEphemerisIdQueryKey(params: Parameters<typeof client.ephemeris>[0]) {
  return ['ephemeris', '/ephemeris/{ephemerisId}', params] as const
}

export function getEphemerisEphemerisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ephemeris>[0],
  options?: Parameters<ReturnType<typeof client.ephemeris>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEphemerisEphemerisIdQueryKey>
  >({
    queryKey: getEphemerisEphemerisIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ephemeris(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEphemerisEphemerisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ephemeris>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEphemerisEphemerisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ephemeris>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEphemerisEphemerisIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEphemerisEphemerisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ephemeris>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ephemeris>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEphemerisEphemerisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ephemeris>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEphemerisEphemerisIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEphemerisEphemerisIdMutationKey() {
  return ['ephemeris', '/ephemeris/{ephemerisId}', 'PUT'] as const
}

export function getPutEphemerisEphemerisIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ephemeris>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ephemeris>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ephemeris>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ephemeris>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ephemeris>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEphemerisEphemerisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ephemeris(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEphemerisEphemerisId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ephemeris>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ephemeris>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ephemeris>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ephemeris>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ephemeris>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEphemerisEphemerisIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEphemerisEphemerisIdMutationKey() {
  return ['ephemeris', '/ephemeris/{ephemerisId}', 'DELETE'] as const
}

export function getDeleteEphemerisEphemerisIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ephemeris>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ephemeris>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ephemeris>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ephemeris>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ephemeris>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEphemerisEphemerisIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ephemeris(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEphemerisEphemerisId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ephemeris>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ephemeris>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ephemeris>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ephemeris>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ephemeris>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEphemerisEphemerisIdMutationOptions<TError, TOnMutateResult>(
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

export function getMissionprofileMissionProfileIdQueryKey(
  params: Parameters<typeof client.missionprofile>[0],
) {
  return ['missionprofile', '/missionprofile/{missionProfileId}', params] as const
}

export function getMissionprofileMissionProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.missionprofile>[0],
  options?: Parameters<ReturnType<typeof client.missionprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMissionprofileMissionProfileIdQueryKey>
  >({
    queryKey: getMissionprofileMissionProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .missionprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMissionprofileMissionProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.missionprofile>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMissionprofileMissionProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.missionprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMissionprofileMissionProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMissionprofileMissionProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.missionprofile>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.missionprofile>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMissionprofileMissionProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.missionprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMissionprofileMissionProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMissionprofileMissionProfileIdMutationKey() {
  return ['missionprofile', '/missionprofile/{missionProfileId}', 'PUT'] as const
}

export function getPutMissionprofileMissionProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.missionprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.missionprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.missionprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.missionprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMissionprofileMissionProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.missionprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMissionprofileMissionProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.missionprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.missionprofile>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.missionprofile>['put']>[0]
          options?: Parameters<ReturnType<typeof client.missionprofile>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMissionprofileMissionProfileIdMutationOptions<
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

export function getDeleteMissionprofileMissionProfileIdMutationKey() {
  return ['missionprofile', '/missionprofile/{missionProfileId}', 'DELETE'] as const
}

export function getDeleteMissionprofileMissionProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.missionprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.missionprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.missionprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.missionprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMissionprofileMissionProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.missionprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMissionprofileMissionProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.missionprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.missionprofile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.missionprofile>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.missionprofile>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.missionprofile>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMissionprofileMissionProfileIdMutationOptions<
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

export function getAgentAgentIdConfigurationQueryKey(params: Parameters<typeof client.agent>[0]) {
  return ['agent', '/agent/{agentId}/configuration', params] as const
}

export function getAgentAgentIdConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  options?: Parameters<ReturnType<typeof client.agent>['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentAgentIdConfigurationQueryKey>
  >({
    queryKey: getAgentAgentIdConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .agent(params)
        .configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentAgentIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentAgentIdConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent>['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentAgentIdConfigurationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentAgentIdConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent>['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentAgentIdConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agent>['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentAgentIdConfigurationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMinuteUsageMutationKey() {
  return ['minute-usage', '/minute-usage', 'POST'] as const
}

export function getPostMinuteUsageMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['minute-usage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['minute-usage']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['minute-usage']['post']>[0]
      options?: Parameters<(typeof client)['minute-usage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMinuteUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['minute-usage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMinuteUsage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['minute-usage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['minute-usage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['minute-usage']['post']>[0]
          options?: Parameters<(typeof client)['minute-usage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMinuteUsageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSatelliteSatelliteIdQueryKey(params: Parameters<typeof client.satellite>[0]) {
  return ['satellite', '/satellite/{satelliteId}', params] as const
}

export function getSatelliteSatelliteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.satellite>[0],
  options?: Parameters<ReturnType<typeof client.satellite>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSatelliteSatelliteIdQueryKey>
  >({
    queryKey: getSatelliteSatelliteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .satellite(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSatelliteSatelliteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.satellite>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSatelliteSatelliteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.satellite>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSatelliteSatelliteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSatelliteSatelliteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.satellite>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.satellite>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSatelliteSatelliteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.satellite>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSatelliteSatelliteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.post>[0]
          options?: Parameters<typeof client.contacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEphemeridesMutationKey() {
  return ['ephemerides', '/ephemerides', 'POST'] as const
}

export function getPostEphemeridesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ephemerides.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ephemerides.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ephemerides.post>[0]
      options?: Parameters<typeof client.ephemerides.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEphemeridesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ephemerides.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEphemerides<
  TError = Exclude<Awaited<ReturnType<typeof client.ephemerides.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ephemerides.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ephemerides.post>[0]
          options?: Parameters<typeof client.ephemerides.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEphemeridesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroundstationQueryKey(options?: Parameters<typeof client.groundstation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groundstation', '/groundstation', keyArgs] as const
}

export function getGroundstationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groundstation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groundstation.get>>['error'], null>,
>(options?: Parameters<typeof client.groundstation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groundstation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroundstationQueryKey>
  >({
    queryKey: getGroundstationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groundstation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroundstation<
  TData = Extract<Awaited<ReturnType<typeof client.groundstation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groundstation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groundstation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroundstationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groundstation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroundstationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroundstation<
  TData = Extract<Awaited<ReturnType<typeof client.groundstation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groundstation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groundstation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroundstationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groundstation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroundstationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSatelliteQueryKey(options?: Parameters<typeof client.satellite.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['satellite', '/satellite', keyArgs] as const
}

export function getSatelliteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.satellite.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.satellite.get>>['error'], null>,
>(options?: Parameters<typeof client.satellite.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.satellite.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSatelliteQueryKey>
  >({
    queryKey: getSatelliteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.satellite.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSatellite<
  TData = Extract<Awaited<ReturnType<typeof client.satellite.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.satellite.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.satellite.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSatelliteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.satellite.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSatelliteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSatellite<
  TData = Extract<Awaited<ReturnType<typeof client.satellite.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.satellite.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.satellite.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSatelliteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.satellite.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSatelliteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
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

export function getPostAgentMutationKey() {
  return ['agent', '/agent', 'POST'] as const
}

export function getPostAgentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.agent.post>[0]
      options?: Parameters<typeof client.agent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgent<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.agent.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.agent.post>[0]
          options?: Parameters<typeof client.agent.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactMutationKey() {
  return ['contact', '/contact', 'POST'] as const
}

export function getPostContactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.post>[0]
      options?: Parameters<typeof client.contact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContact<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.post>[0]
          options?: Parameters<typeof client.contact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAgentAgentIdMutationKey() {
  return ['agent', '/agent/{agentId}', 'PUT'] as const
}

export function getPutAgentAgentIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agent>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.agent>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.agent>['put']>[0]
      options?: Parameters<ReturnType<typeof client.agent>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAgentAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agent(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAgentAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agent>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agent>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.agent>['put']>[0]
          options?: Parameters<ReturnType<typeof client.agent>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAgentAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
