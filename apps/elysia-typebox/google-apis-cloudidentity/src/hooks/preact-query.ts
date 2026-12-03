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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1DevicesQueryKey(
  options?: Parameters<typeof client.v1beta1.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/devices', keyArgs] as const
}

export function getV1beta1DevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta1.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1DevicesQueryKey>
  >({
    queryKey: getV1beta1DevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Devices<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1DevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1DevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Devices<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1DevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1DevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1beta1DevicesMutationKey() {
  return ['v1beta1', '/v1beta1/devices', 'POST'] as const
}

export function getPostV1beta1DevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta1.devices.post>[0]
      options?: Parameters<typeof client.v1beta1.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1DevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta1.devices.post>[0]
          options?: Parameters<typeof client.v1beta1.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1DevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1GroupsQueryKey(
  options?: Parameters<typeof client.v1beta1.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/groups', keyArgs] as const
}

export function getV1beta1GroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta1.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1GroupsQueryKey>
  >({
    queryKey: getV1beta1GroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Groups<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Groups<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1beta1GroupsMutationKey() {
  return ['v1beta1', '/v1beta1/groups', 'POST'] as const
}

export function getPostV1beta1GroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta1.groups.post>[0]
      options?: Parameters<typeof client.v1beta1.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1GroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta1.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta1.groups.post>[0]
          options?: Parameters<typeof client.v1beta1.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1GroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1GroupsLookupQueryKey(
  options?: Parameters<(typeof client.v1beta1)['groups:lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/groups:lookup', keyArgs] as const
}

export function getV1beta1GroupsLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1beta1)['groups:lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1GroupsLookupQueryKey>
  >({
    queryKey: getV1beta1GroupsLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1['groups:lookup'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1GroupsLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1GroupsLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1)['groups:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1GroupsLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1GroupsLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta1)['groups:lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1GroupsLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1)['groups:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1GroupsLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1beta1GroupsSearchQueryKey(
  options?: Parameters<(typeof client.v1beta1)['groups:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/groups:search', keyArgs] as const
}

export function getV1beta1GroupsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1beta1)['groups:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1GroupsSearchQueryKey>
  >({
    queryKey: getV1beta1GroupsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1['groups:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1GroupsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1GroupsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1)['groups:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1GroupsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1GroupsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta1)['groups:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1GroupsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1beta1)['groups:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1GroupsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1beta1InboundSamlSsoProfilesQueryKey(
  options?: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/inboundSamlSsoProfiles', keyArgs] as const
}

export function getV1beta1InboundSamlSsoProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1InboundSamlSsoProfilesQueryKey>
  >({
    queryKey: getV1beta1InboundSamlSsoProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.inboundSamlSsoProfiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1InboundSamlSsoProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1InboundSamlSsoProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1InboundSamlSsoProfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1InboundSamlSsoProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1InboundSamlSsoProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1InboundSamlSsoProfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1InboundSamlSsoProfilesMutationKey() {
  return ['v1beta1', '/v1beta1/inboundSamlSsoProfiles', 'POST'] as const
}

export function getPostV1beta1InboundSamlSsoProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.post>[0]
      options?: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1InboundSamlSsoProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.inboundSamlSsoProfiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1InboundSamlSsoProfiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta1.inboundSamlSsoProfiles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.post>[0]
          options?: Parameters<typeof client.v1beta1.inboundSamlSsoProfiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1InboundSamlSsoProfilesMutationOptions<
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

export function getV1beta1InboundSsoAssignmentsQueryKey(
  options?: Parameters<typeof client.v1beta1.inboundSsoAssignments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/inboundSsoAssignments', keyArgs] as const
}

export function getV1beta1InboundSsoAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1beta1.inboundSsoAssignments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1InboundSsoAssignmentsQueryKey>
  >({
    queryKey: getV1beta1InboundSsoAssignmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta1.inboundSsoAssignments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1InboundSsoAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1InboundSsoAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.inboundSsoAssignments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1InboundSsoAssignmentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1InboundSsoAssignments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1InboundSsoAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.inboundSsoAssignments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1InboundSsoAssignmentsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1InboundSsoAssignmentsMutationKey() {
  return ['v1beta1', '/v1beta1/inboundSsoAssignments', 'POST'] as const
}

export function getPostV1beta1InboundSsoAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta1.inboundSsoAssignments.post>[0]
      options?: Parameters<typeof client.v1beta1.inboundSsoAssignments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1InboundSsoAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.inboundSsoAssignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1InboundSsoAssignments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta1.inboundSsoAssignments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta1.inboundSsoAssignments.post>[0]
          options?: Parameters<typeof client.v1beta1.inboundSsoAssignments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1InboundSsoAssignmentsMutationOptions<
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

export function getV1beta1NameQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}', params, keyArgs] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PATCH'] as const
}

export function getPatchV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1ParentDeviceUsersQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/deviceUsers', params, keyArgs] as const
}

export function getV1beta1ParentDeviceUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentDeviceUsersQueryKey>
  >({
    queryKey: getV1beta1ParentDeviceUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .deviceUsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentDeviceUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentDeviceUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentDeviceUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentDeviceUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentDeviceUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['deviceUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentDeviceUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentIdpCredentialsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/idpCredentials', params, keyArgs] as const
}

export function getV1beta1ParentIdpCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentIdpCredentialsQueryKey>
  >({
    queryKey: getV1beta1ParentIdpCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .idpCredentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentIdpCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentIdpCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentIdpCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentIdpCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentIdpCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentIdpCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentIdpCredentialsAddMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/idpCredentials:add', 'POST'] as const
}

export function getPostV1beta1ParentIdpCredentialsAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentIdpCredentialsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params)['idpCredentials:add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentIdpCredentialsAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['idpCredentials:add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentIdpCredentialsAddMutationOptions<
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

export function getV1beta1ParentMembershipsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/memberships', params, keyArgs] as const
}

export function getV1beta1ParentMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentMembershipsMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/memberships', 'POST'] as const
}

export function getPostV1beta1ParentMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['memberships']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['memberships']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getV1beta1ParentMembershipsCheckTransitiveMembershipQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/{parent}/memberships:checkTransitiveMembership',
    params,
    keyArgs,
  ] as const
}

export function getV1beta1ParentMembershipsCheckTransitiveMembershipQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsCheckTransitiveMembershipQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsCheckTransitiveMembershipQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['memberships:checkTransitiveMembership'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMembershipsCheckTransitiveMembership<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsCheckTransitiveMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsCheckTransitiveMembershipQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMembershipsCheckTransitiveMembership<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsCheckTransitiveMembershipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:checkTransitiveMembership']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsCheckTransitiveMembershipQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentMembershipsGetMembershipGraphQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/memberships:getMembershipGraph', params, keyArgs] as const
}

export function getV1beta1ParentMembershipsGetMembershipGraphQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsGetMembershipGraphQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsGetMembershipGraphQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['memberships:getMembershipGraph'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMembershipsGetMembershipGraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsGetMembershipGraphQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsGetMembershipGraphQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMembershipsGetMembershipGraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsGetMembershipGraphQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:getMembershipGraph']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsGetMembershipGraphQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentMembershipsLookupQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/memberships:lookup', params, keyArgs] as const
}

export function getV1beta1ParentMembershipsLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsLookupQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsLookupQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['memberships:lookup'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMembershipsLookup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsLookupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMembershipsLookup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['memberships:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsLookupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentMembershipsSearchDirectGroupsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/memberships:searchDirectGroups', params, keyArgs] as const
}

export function getV1beta1ParentMembershipsSearchDirectGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsSearchDirectGroupsQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsSearchDirectGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['memberships:searchDirectGroups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMembershipsSearchDirectGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsSearchDirectGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsSearchDirectGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMembershipsSearchDirectGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsSearchDirectGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:searchDirectGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsSearchDirectGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentMembershipsSearchTransitiveGroupsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/{parent}/memberships:searchTransitiveGroups',
    params,
    keyArgs,
  ] as const
}

export function getV1beta1ParentMembershipsSearchTransitiveGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsSearchTransitiveGroupsQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsSearchTransitiveGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['memberships:searchTransitiveGroups'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMembershipsSearchTransitiveGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsSearchTransitiveGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsSearchTransitiveGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMembershipsSearchTransitiveGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsSearchTransitiveGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:searchTransitiveGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsSearchTransitiveGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta1',
    '/v1beta1/{parent}/memberships:searchTransitiveMemberships',
    params,
    keyArgs,
  ] as const
}

export function getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryKey>
  >({
    queryKey: getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['memberships:searchTransitiveMemberships'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentMembershipsSearchTransitiveMemberships<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentMembershipsSearchTransitiveMemberships<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['memberships:searchTransitiveMemberships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentMembershipsSearchTransitiveMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentUserinvitationsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['userinvitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/userinvitations', params, keyArgs] as const
}

export function getV1beta1ParentUserinvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['userinvitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentUserinvitationsQueryKey>
  >({
    queryKey: getV1beta1ParentUserinvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .userinvitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentUserinvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentUserinvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['userinvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentUserinvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentUserinvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userinvitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentUserinvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['userinvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentUserinvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
