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

export function getDeviceKey() {
  return ['device'] as const
}

export function getDeviceInvitesKey() {
  return ['device-invites'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPostureKey() {
  return ['posture'] as const
}

export function getTailnetKey() {
  return ['tailnet'] as const
}

export function getUserInvitesKey() {
  return ['user-invites'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getTailnetTailnetDevicesQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/devices', params] as const
}

export function getTailnetTailnetDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetDevicesQueryKey>
  >({
    queryKey: getTailnetTailnetDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTailnetTailnetMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}', 'DELETE'] as const
}

export function getDeleteTailnetTailnetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tailnet>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTailnetTailnetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTailnetTailnet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tailnet>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTailnetTailnetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTailnetTailnetDeviceAttributesMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/device-attributes', 'PATCH'] as const
}

export function getPatchTailnetTailnetDeviceAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTailnetTailnetDeviceAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params)['device-attributes'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTailnetTailnetDeviceAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['device-attributes']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['device-attributes']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTailnetTailnetDeviceAttributesMutationOptions<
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

export function getDeviceDeviceIdQueryKey(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['device', '/device/{deviceId}', params, keyArgs] as const
}

export function getDeviceDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceDeviceIdQueryKey>
  >({
    queryKey: getDeviceDeviceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .device(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeviceDeviceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeviceDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeviceDeviceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDeviceDeviceIdMutationKey() {
  return ['device', '/device/{deviceId}', 'DELETE'] as const
}

export function getDeleteDeviceDeviceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.device>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.device>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeviceDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeviceDeviceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.device>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.device>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeviceDeviceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdExpireMutationKey() {
  return ['device', '/device/{deviceId}/expire', 'POST'] as const
}

export function getPostDeviceDeviceIdExpireMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.device>['expire']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['expire']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdExpireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).expire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdExpire<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['expire']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.device>['expire']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['expire']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdExpireMutationOptions<TError, TOnMutateResult>(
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

export function getDeviceDeviceIdRoutesQueryKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceId}/routes', params] as const
}

export function getDeviceDeviceIdRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['routes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceDeviceIdRoutesQueryKey>
  >({
    queryKey: getDeviceDeviceIdRoutesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .device(params)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceDeviceIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeviceDeviceIdRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeviceDeviceIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeviceDeviceIdRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdRoutesMutationKey() {
  return ['device', '/device/{deviceId}/routes', 'POST'] as const
}

export function getPostDeviceDeviceIdRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['routes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['routes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['routes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['routes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['routes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdRoutesMutationOptions<TError, TOnMutateResult>(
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

export function getPostDeviceDeviceIdAuthorizedMutationKey() {
  return ['device', '/device/{deviceId}/authorized', 'POST'] as const
}

export function getPostDeviceDeviceIdAuthorizedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['authorized']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['authorized']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdAuthorizedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).authorized.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdAuthorized<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['authorized']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['authorized']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['authorized']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdAuthorizedMutationOptions<TError, TOnMutateResult>(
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

export function getPostDeviceDeviceIdNameMutationKey() {
  return ['device', '/device/{deviceId}/name', 'POST'] as const
}

export function getPostDeviceDeviceIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['name']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['name']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).name.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['name']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['name']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['name']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdTagsMutationKey() {
  return ['device', '/device/{deviceId}/tags', 'POST'] as const
}

export function getPostDeviceDeviceIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdKeyMutationKey() {
  return ['device', '/device/{deviceId}/key', 'POST'] as const
}

export function getPostDeviceDeviceIdKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['key']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['key']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['key']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['key']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdIpMutationKey() {
  return ['device', '/device/{deviceId}/ip', 'POST'] as const
}

export function getPostDeviceDeviceIdIpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['ip']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['ip']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).ip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdIp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['ip']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['ip']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['ip']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdIpMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeviceDeviceIdAttributesQueryKey(params: Parameters<typeof client.device>[0]) {
  return ['device', '/device/{deviceId}/attributes', params] as const
}

export function getDeviceDeviceIdAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceDeviceIdAttributesQueryKey>
  >({
    queryKey: getDeviceDeviceIdAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .device(params)
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceDeviceIdAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeviceDeviceIdAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeviceDeviceIdAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeviceDeviceIdAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdAttributesAttributeKeyMutationKey() {
  return ['device', '/device/{deviceId}/attributes/{attributeKey}', 'POST'] as const
}

export function getPostDeviceDeviceIdAttributesAttributeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  params2: Parameters<ReturnType<typeof client.device>['attributes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdAttributesAttributeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).attributes(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdAttributesAttributeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  params2: Parameters<ReturnType<typeof client.device>['attributes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.device>['attributes']>['post']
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
  const mutationDefaults = getPostDeviceDeviceIdAttributesAttributeKeyMutationOptions<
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

export function getDeleteDeviceDeviceIdAttributesAttributeKeyMutationKey() {
  return ['device', '/device/{deviceId}/attributes/{attributeKey}', 'DELETE'] as const
}

export function getDeleteDeviceDeviceIdAttributesAttributeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  params2: Parameters<ReturnType<typeof client.device>['attributes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeviceDeviceIdAttributesAttributeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params).attributes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeviceDeviceIdAttributesAttributeKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  params2: Parameters<ReturnType<typeof client.device>['attributes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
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
  const mutationDefaults = getDeleteDeviceDeviceIdAttributesAttributeKeyMutationOptions<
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

export function getDeviceDeviceIdDeviceInvitesQueryKey(
  params: Parameters<typeof client.device>[0],
) {
  return ['device', '/device/{deviceId}/device-invites', params] as const
}

export function getDeviceDeviceIdDeviceInvitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: Parameters<ReturnType<typeof client.device>['device-invites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceDeviceIdDeviceInvitesQueryKey>
  >({
    queryKey: getDeviceDeviceIdDeviceInvitesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .device(params)
        ['device-invites'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceDeviceIdDeviceInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdDeviceInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['device-invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeviceDeviceIdDeviceInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeviceDeviceIdDeviceInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceDeviceIdDeviceInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['device-invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeviceDeviceIdDeviceInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeviceDeviceIdDeviceInvitesMutationKey() {
  return ['device', '/device/{deviceId}/device-invites', 'POST'] as const
}

export function getPostDeviceDeviceIdDeviceInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.device>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceDeviceIdDeviceInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device(params)['device-invites'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceDeviceIdDeviceInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.device>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.device>['device-invites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceDeviceIdDeviceInvitesMutationOptions<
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

export function getTailnetTailnetUserInvitesQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/user-invites', params] as const
}

export function getTailnetTailnetUserInvitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetUserInvitesQueryKey>
  >({
    queryKey: getTailnetTailnetUserInvitesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        ['user-invites'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetUserInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetUserInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetUserInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetUserInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetUserInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetUserInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetUserInvitesMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/user-invites', 'POST'] as const
}

export function getPostTailnetTailnetUserInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetUserInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params)['user-invites'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetUserInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetUserInvitesMutationOptions<TError, TOnMutateResult>(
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

export function getUserInvitesUserInviteIdQueryKey(
  params: Parameters<(typeof client)['user-invites']>[0],
) {
  return ['user-invites', '/user-invites/{userInviteId}', params] as const
}

export function getUserInvitesUserInviteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: Parameters<ReturnType<(typeof client)['user-invites']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserInvitesUserInviteIdQueryKey>
  >({
    queryKey: getUserInvitesUserInviteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-invites'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserInvitesUserInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserInvitesUserInviteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['user-invites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserInvitesUserInviteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserInvitesUserInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserInvitesUserInviteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['user-invites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserInvitesUserInviteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserInvitesUserInviteIdMutationKey() {
  return ['user-invites', '/user-invites/{userInviteId}', 'DELETE'] as const
}

export function getDeleteUserInvitesUserInviteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['user-invites']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserInvitesUserInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user-invites'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserInvitesUserInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['user-invites']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserInvitesUserInviteIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserInvitesUserInviteIdResendMutationKey() {
  return ['user-invites', '/user-invites/{userInviteId}/resend', 'POST'] as const
}

export function getPostUserInvitesUserInviteIdResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['user-invites']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserInvitesUserInviteIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user-invites'](params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserInvitesUserInviteIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-invites']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['user-invites']>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserInvitesUserInviteIdResendMutationOptions<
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

export function getDeviceInvitesDeviceInviteIdQueryKey(
  params: Parameters<(typeof client)['device-invites']>[0],
) {
  return ['device-invites', '/device-invites/{deviceInviteId}', params] as const
}

export function getDeviceInvitesDeviceInviteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: Parameters<ReturnType<(typeof client)['device-invites']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceInvitesDeviceInviteIdQueryKey>
  >({
    queryKey: getDeviceInvitesDeviceInviteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['device-invites'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceInvitesDeviceInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceInvitesDeviceInviteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['device-invites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeviceInvitesDeviceInviteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeviceInvitesDeviceInviteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceInvitesDeviceInviteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['device-invites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeviceInvitesDeviceInviteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDeviceInvitesDeviceInviteIdMutationKey() {
  return ['device-invites', '/device-invites/{deviceInviteId}', 'DELETE'] as const
}

export function getDeleteDeviceInvitesDeviceInviteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['device-invites']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeviceInvitesDeviceInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['device-invites'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeviceInvitesDeviceInviteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['device-invites']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeviceInvitesDeviceInviteIdMutationOptions<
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

export function getPostDeviceInvitesDeviceInviteIdResendMutationKey() {
  return ['device-invites', '/device-invites/{deviceInviteId}/resend', 'POST'] as const
}

export function getPostDeviceInvitesDeviceInviteIdResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['device-invites']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceInvitesDeviceInviteIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['device-invites'](params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceInvitesDeviceInviteIdResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['device-invites']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['device-invites']>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceInvitesDeviceInviteIdResendMutationOptions<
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

export function getPostDeviceInvitesAcceptMutationKey() {
  return ['device-invites', '/device-invites/-/accept', 'POST'] as const
}

export function getPostDeviceInvitesAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[0]
      options?: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceInvitesAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['device-invites']['-'].accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceInvitesAccept<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['device-invites']['-']['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[0]
          options?: Parameters<(typeof client)['device-invites']['-']['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceInvitesAcceptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTailnetTailnetLoggingConfigurationQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/configuration', params] as const
}

export function getTailnetTailnetLoggingConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetLoggingConfigurationQueryKey>
  >({
    queryKey: getTailnetTailnetLoggingConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .logging.configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetLoggingConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetLoggingConfigurationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetLoggingConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetLoggingConfigurationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTailnetTailnetLoggingNetworkQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/network', params] as const
}

export function getTailnetTailnetLoggingNetworkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['logging']['network']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetLoggingNetworkQueryKey>
  >({
    queryKey: getTailnetTailnetLoggingNetworkQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .logging.network.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetLoggingNetwork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['network']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetLoggingNetworkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetLoggingNetwork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['logging']['network']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetLoggingNetworkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTailnetTailnetLoggingLogTypeStreamStatusQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream/status', params, params2] as const
}

export function getTailnetTailnetLoggingLogTypeStreamStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamStatusQueryKey>
  >({
    queryKey: getTailnetTailnetLoggingLogTypeStreamStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .logging(params2)
        .stream.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetLoggingLogTypeStreamStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetLoggingLogTypeStreamStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetLoggingLogTypeStreamStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetLoggingLogTypeStreamStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTailnetTailnetLoggingLogTypeStreamQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream', params, params2] as const
}

export function getTailnetTailnetLoggingLogTypeStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamQueryKey>
  >({
    queryKey: getTailnetTailnetLoggingLogTypeStreamQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .logging(params2)
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetLoggingLogTypeStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetLoggingLogTypeStreamQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetLoggingLogTypeStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetLoggingLogTypeStreamQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTailnetTailnetLoggingLogTypeStreamMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream', 'PUT'] as const
}

export function getPutTailnetTailnetLoggingLogTypeStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTailnetTailnetLoggingLogTypeStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tailnet(params)
        .logging(params2)
        .stream.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTailnetTailnetLoggingLogTypeStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['put']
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
  const mutationDefaults = getPutTailnetTailnetLoggingLogTypeStreamMutationOptions<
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

export function getDeleteTailnetTailnetLoggingLogTypeStreamMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/logging/{logType}/stream', 'DELETE'] as const
}

export function getDeleteTailnetTailnetLoggingLogTypeStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTailnetTailnetLoggingLogTypeStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tailnet(params)
        .logging(params2)
        .stream.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTailnetTailnetLoggingLogTypeStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['logging']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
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
  const mutationDefaults = getDeleteTailnetTailnetLoggingLogTypeStreamMutationOptions<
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

export function getPostTailnetTailnetAwsExternalIdMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/aws-external-id', 'POST'] as const
}

export function getPostTailnetTailnetAwsExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetAwsExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params)['aws-external-id'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetAwsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['aws-external-id']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetAwsExternalIdMutationOptions<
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

export function getPostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyMutationKey() {
  return [
    'tailnet',
    '/tailnet/{tailnet}/aws-external-id/{id}/validate-aws-trust-policy',
    'POST',
  ] as const
}

export function getPostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tailnet>['aws-external-id']
        >['validate-aws-trust-policy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.tailnet>['aws-external-id']
          >['validate-aws-trust-policy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.tailnet>['aws-external-id']
        >['validate-aws-trust-policy']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.tailnet>['aws-external-id']
        >['validate-aws-trust-policy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tailnet(params)
        ['aws-external-id'](params2)
        ['validate-aws-trust-policy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tailnet>['aws-external-id']
        >['validate-aws-trust-policy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['aws-external-id']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.tailnet>['aws-external-id']
              >['validate-aws-trust-policy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.tailnet>['aws-external-id']
            >['validate-aws-trust-policy']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.tailnet>['aws-external-id']
            >['validate-aws-trust-policy']['post']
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
    getPostTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyMutationOptions<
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

export function getTailnetTailnetDnsNameserversQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/nameservers', params] as const
}

export function getTailnetTailnetDnsNameserversQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetDnsNameserversQueryKey>
  >({
    queryKey: getTailnetTailnetDnsNameserversQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .dns.nameservers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetDnsNameservers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsNameserversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetDnsNameserversQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetDnsNameservers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsNameserversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetDnsNameserversQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetDnsNameserversMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/nameservers', 'POST'] as const
}

export function getPostTailnetTailnetDnsNameserversMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetDnsNameserversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).dns.nameservers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetDnsNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetDnsNameserversMutationOptions<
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

export function getTailnetTailnetDnsPreferencesQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/preferences', params] as const
}

export function getTailnetTailnetDnsPreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetDnsPreferencesQueryKey>
  >({
    queryKey: getTailnetTailnetDnsPreferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .dns.preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetDnsPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsPreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetDnsPreferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetDnsPreferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsPreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetDnsPreferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetDnsPreferencesMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/preferences', 'POST'] as const
}

export function getPostTailnetTailnetDnsPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetDnsPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).dns.preferences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetDnsPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetDnsPreferencesMutationOptions<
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

export function getTailnetTailnetDnsSearchpathsQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/searchpaths', params] as const
}

export function getTailnetTailnetDnsSearchpathsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetDnsSearchpathsQueryKey>
  >({
    queryKey: getTailnetTailnetDnsSearchpathsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .dns.searchpaths.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetDnsSearchpaths<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsSearchpathsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetDnsSearchpathsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetDnsSearchpaths<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsSearchpathsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetDnsSearchpathsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetDnsSearchpathsMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/searchpaths', 'POST'] as const
}

export function getPostTailnetTailnetDnsSearchpathsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetDnsSearchpathsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).dns.searchpaths.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetDnsSearchpaths<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetDnsSearchpathsMutationOptions<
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

export function getTailnetTailnetDnsSplitDnsQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', params] as const
}

export function getTailnetTailnetDnsSplitDnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetDnsSplitDnsQueryKey>
  >({
    queryKey: getTailnetTailnetDnsSplitDnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .dns['split-dns'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetDnsSplitDns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsSplitDnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetDnsSplitDnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetDnsSplitDns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsSplitDnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetDnsSplitDnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTailnetTailnetDnsSplitDnsMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', 'PUT'] as const
}

export function getPutTailnetTailnetDnsSplitDnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTailnetTailnetDnsSplitDnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).dns['split-dns'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTailnetTailnetDnsSplitDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTailnetTailnetDnsSplitDnsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTailnetTailnetDnsSplitDnsMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', 'PATCH'] as const
}

export function getPatchTailnetTailnetDnsSplitDnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTailnetTailnetDnsSplitDnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).dns['split-dns'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTailnetTailnetDnsSplitDns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTailnetTailnetDnsSplitDnsMutationOptions<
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

export function getTailnetTailnetDnsConfigurationQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/configuration', params] as const
}

export function getTailnetTailnetDnsConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetDnsConfigurationQueryKey>
  >({
    queryKey: getTailnetTailnetDnsConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .dns.configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetDnsConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetDnsConfigurationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetDnsConfiguration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetDnsConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetDnsConfigurationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetDnsConfigurationMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/dns/configuration', 'POST'] as const
}

export function getPostTailnetTailnetDnsConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetDnsConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).dns.configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetDnsConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetDnsConfigurationMutationOptions<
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

export function getTailnetTailnetKeysQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tailnet', '/tailnet/{tailnet}/keys', params, keyArgs] as const
}

export function getTailnetTailnetKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetKeysQueryKey>
  >({
    queryKey: getTailnetTailnetKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .keys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTailnetTailnetKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTailnetTailnetKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTailnetTailnetKeysMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/keys', 'POST'] as const
}

export function getPostTailnetTailnetKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetKeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTailnetTailnetKeysKeyIdQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', params, params2] as const
}

export function getTailnetTailnetKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetKeysKeyIdQueryKey>
  >({
    queryKey: getTailnetTailnetKeysKeyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .keys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetKeysKeyIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetKeysKeyIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTailnetTailnetKeysKeyIdMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', 'PUT'] as const
}

export function getPutTailnetTailnetKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTailnetTailnetKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).keys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTailnetTailnetKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTailnetTailnetKeysKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTailnetTailnetKeysKeyIdMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', 'DELETE'] as const
}

export function getDeleteTailnetTailnetKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTailnetTailnetKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).keys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTailnetTailnetKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTailnetTailnetKeysKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getTailnetTailnetAclQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tailnet', '/tailnet/{tailnet}/acl', params, keyArgs] as const
}

export function getTailnetTailnetAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetAclQueryKey>
  >({
    queryKey: getTailnetTailnetAclQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTailnetTailnetAclQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetAclQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTailnetTailnetAclQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTailnetTailnetAclMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/acl', 'POST'] as const
}

export function getPostTailnetTailnetAclMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['acl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetAclMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetAclPreviewMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/acl/preview', 'POST'] as const
}

export function getPostTailnetTailnetAclPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetAclPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).acl.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetAclPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['preview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['acl']['preview']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetAclPreviewMutationOptions<TError, TOnMutateResult>(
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

export function getPostTailnetTailnetAclValidateMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/acl/validate', 'POST'] as const
}

export function getPostTailnetTailnetAclValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetAclValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).acl.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetAclValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['acl']['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetAclValidateMutationOptions<TError, TOnMutateResult>(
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

export function getTailnetTailnetPostureIntegrationsQueryKey(
  params: Parameters<typeof client.tailnet>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/posture/integrations', params] as const
}

export function getTailnetTailnetPostureIntegrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetPostureIntegrationsQueryKey>
  >({
    queryKey: getTailnetTailnetPostureIntegrationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .posture.integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetPostureIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetPostureIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetPostureIntegrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetPostureIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetPostureIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetPostureIntegrationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetPostureIntegrationsMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/posture/integrations', 'POST'] as const
}

export function getPostTailnetTailnetPostureIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetPostureIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).posture.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetPostureIntegrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.tailnet>['posture']['integrations']['post']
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
  const mutationDefaults = getPostTailnetTailnetPostureIntegrationsMutationOptions<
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

export function getPostureIntegrationsIdQueryKey(
  params: Parameters<typeof client.posture.integrations>[0],
) {
  return ['posture', '/posture/integrations/{id}', params] as const
}

export function getPostureIntegrationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: Parameters<ReturnType<typeof client.posture.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostureIntegrationsIdQueryKey>
  >({
    queryKey: getPostureIntegrationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.posture
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostureIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostureIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posture.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPostureIntegrationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePostureIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostureIntegrationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posture.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPostureIntegrationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePostureIntegrationsIdMutationKey() {
  return ['posture', '/posture/integrations/{id}', 'DELETE'] as const
}

export function getDeletePostureIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posture.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostureIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posture.integrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostureIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.posture.integrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePostureIntegrationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPostureIntegrationsIdMutationKey() {
  return ['posture', '/posture/integrations/{id}', 'PATCH'] as const
}

export function getPatchPostureIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posture.integrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPostureIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posture.integrations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPostureIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posture.integrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.posture.integrations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPostureIntegrationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getTailnetTailnetUsersQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/users', params] as const
}

export function getTailnetTailnetUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetUsersQueryKey>
  >({
    queryKey: getTailnetTailnetUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersUserIdRoleMutationKey() {
  return ['users', '/users/{userId}/role', 'POST'] as const
}

export function getPostUsersUserIdRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['role']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['role']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).role.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdRole<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['role']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['role']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['role']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdRoleMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdApproveMutationKey() {
  return ['users', '/users/{userId}/approve', 'POST'] as const
}

export function getPostUsersUserIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdApproveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdSuspendMutationKey() {
  return ['users', '/users/{userId}/suspend', 'POST'] as const
}

export function getPostUsersUserIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdSuspendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdRestoreMutationKey() {
  return ['users', '/users/{userId}/restore', 'POST'] as const
}

export function getPostUsersUserIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['restore']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['restore']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['restore']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdRestoreMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdDeleteMutationKey() {
  return ['users', '/users/{userId}/delete', 'POST'] as const
}

export function getPostUsersUserIdDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdDeleteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTailnetTailnetContactsQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/contacts', params] as const
}

export function getTailnetTailnetContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetContactsQueryKey>
  >({
    queryKey: getTailnetTailnetContactsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchTailnetTailnetContactsContactTypeMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/contacts/{contactType}', 'PATCH'] as const
}

export function getPatchTailnetTailnetContactsContactTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTailnetTailnetContactsContactTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).contacts(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTailnetTailnetContactsContactType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['contacts']>['patch']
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
  const mutationDefaults = getPatchTailnetTailnetContactsContactTypeMutationOptions<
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

export function getPostTailnetTailnetContactsContactTypeResendVerificationEmailMutationKey() {
  return [
    'tailnet',
    '/tailnet/{tailnet}/contacts/{contactType}/resend-verification-email',
    'POST',
  ] as const
}

export function getPostTailnetTailnetContactsContactTypeResendVerificationEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tailnet>['contacts']
        >['resend-verification-email']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.tailnet>['contacts']
          >['resend-verification-email']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.tailnet>['contacts']
        >['resend-verification-email']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.tailnet>['contacts']
        >['resend-verification-email']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetContactsContactTypeResendVerificationEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tailnet(params)
        .contacts(params2)
        ['resend-verification-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetContactsContactTypeResendVerificationEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tailnet>['contacts']
        >['resend-verification-email']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.tailnet>['contacts']
              >['resend-verification-email']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.tailnet>['contacts']
            >['resend-verification-email']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.tailnet>['contacts']
            >['resend-verification-email']['post']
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
    getPostTailnetTailnetContactsContactTypeResendVerificationEmailMutationOptions<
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

export function getTailnetTailnetWebhooksQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/webhooks', params] as const
}

export function getTailnetTailnetWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetWebhooksQueryKey>
  >({
    queryKey: getTailnetTailnetWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetWebhooksMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/webhooks', 'POST'] as const
}

export function getPostTailnetTailnetWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetWebhooksMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksEndpointIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{endpointId}', params] as const
}

export function getWebhooksEndpointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksEndpointIdQueryKey>
  >({
    queryKey: getWebhooksEndpointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksEndpointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksEndpointIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksEndpointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksEndpointIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWebhooksEndpointIdMutationKey() {
  return ['webhooks', '/webhooks/{endpointId}', 'DELETE'] as const
}

export function getDeleteWebhooksEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksEndpointIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWebhooksEndpointIdMutationKey() {
  return ['webhooks', '/webhooks/{endpointId}', 'PATCH'] as const
}

export function getPatchWebhooksEndpointIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksEndpointId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksEndpointIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksEndpointIdTestMutationKey() {
  return ['webhooks', '/webhooks/{endpointId}/test', 'POST'] as const
}

export function getPostWebhooksEndpointIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksEndpointIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksEndpointIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksEndpointIdTestMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksEndpointIdRotateMutationKey() {
  return ['webhooks', '/webhooks/{endpointId}/rotate', 'POST'] as const
}

export function getPostWebhooksEndpointIdRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksEndpointIdRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksEndpointIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['rotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['rotate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksEndpointIdRotateMutationOptions<TError, TOnMutateResult>(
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

export function getTailnetTailnetSettingsQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/settings', params] as const
}

export function getTailnetTailnetSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetSettingsQueryKey>
  >({
    queryKey: getTailnetTailnetSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchTailnetTailnetSettingsMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/settings', 'PATCH'] as const
}

export function getPatchTailnetTailnetSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTailnetTailnetSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTailnetTailnetSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['settings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTailnetTailnetSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getTailnetTailnetServicesQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/services', params] as const
}

export function getTailnetTailnetServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetServicesQueryKey>
  >({
    queryKey: getTailnetTailnetServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTailnetTailnetServicesServiceNameQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}', params, params2] as const
}

export function getTailnetTailnetServicesServiceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetServicesServiceNameQueryKey>
  >({
    queryKey: getTailnetTailnetServicesServiceNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .services(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetServicesServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetServicesServiceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetServicesServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetServicesServiceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTailnetTailnetServicesServiceNameMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}', 'PUT'] as const
}

export function getPutTailnetTailnetServicesServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTailnetTailnetServicesServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).services(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTailnetTailnetServicesServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTailnetTailnetServicesServiceNameMutationOptions<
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

export function getDeleteTailnetTailnetServicesServiceNameMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}', 'DELETE'] as const
}

export function getDeleteTailnetTailnetServicesServiceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTailnetTailnetServicesServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params).services(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTailnetTailnetServicesServiceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']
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
  const mutationDefaults = getDeleteTailnetTailnetServicesServiceNameMutationOptions<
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

export function getTailnetTailnetServicesServiceNameDevicesQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/services/{serviceName}/devices', params, params2] as const
}

export function getTailnetTailnetServicesServiceNameDevicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetServicesServiceNameDevicesQueryKey>
  >({
    queryKey: getTailnetTailnetServicesServiceNameDevicesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .services(params2)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetServicesServiceNameDevices<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesServiceNameDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetServicesServiceNameDevicesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetServicesServiceNameDevices<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesServiceNameDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetServicesServiceNameDevicesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    params,
    params2,
    params3,
  ] as const
}

export function getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
    >['approved']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
          >['approved']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey>
  >({
    queryKey: getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        .services(params2)
        .device(params3)
        .approved.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetServicesServiceNameDeviceDeviceIdApproved<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
              >['approved']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
      >['approved']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetServicesServiceNameDeviceDeviceIdApproved<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
              >['approved']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
      >['approved']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedMutationKey() {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    'POST',
  ] as const
}

export function getPostTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
          >['approved']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tailnet(params)
        .services(params2)
        .device(params3)
        .approved.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetServicesServiceNameDeviceDeviceIdApproved<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
        >['approved']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['services']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
              >['approved']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
            >['approved']['post']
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
    getPostTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedMutationOptions<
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

export function getTailnetTailnetOauthAppsQueryKey(params: Parameters<typeof client.tailnet>[0]) {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps', params] as const
}

export function getTailnetTailnetOauthAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetOauthAppsQueryKey>
  >({
    queryKey: getTailnetTailnetOauthAppsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        ['oauth-apps'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetOauthApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetOauthAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetOauthAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetOauthApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetOauthAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetOauthAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTailnetTailnetOauthAppsMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps', 'POST'] as const
}

export function getPostTailnetTailnetOauthAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tailnet>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTailnetTailnetOauthAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params)['oauth-apps'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTailnetTailnetOauthApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTailnetTailnetOauthAppsMutationOptions<TError, TOnMutateResult>(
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

export function getTailnetTailnetOauthAppsAppIdQueryKey(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
) {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps/{appId}', params, params2] as const
}

export function getTailnetTailnetOauthAppsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTailnetTailnetOauthAppsAppIdQueryKey>
  >({
    queryKey: getTailnetTailnetOauthAppsAppIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tailnet(params)
        ['oauth-apps'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTailnetTailnetOauthAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetOauthAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTailnetTailnetOauthAppsAppIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTailnetTailnetOauthAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTailnetTailnetOauthAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTailnetTailnetOauthAppsAppIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTailnetTailnetOauthAppsAppIdMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps/{appId}', 'PUT'] as const
}

export function getPutTailnetTailnetOauthAppsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTailnetTailnetOauthAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tailnet(params)['oauth-apps'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTailnetTailnetOauthAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['put']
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
  const mutationDefaults = getPutTailnetTailnetOauthAppsAppIdMutationOptions<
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

export function getDeleteTailnetTailnetOauthAppsAppIdMutationKey() {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps/{appId}', 'DELETE'] as const
}

export function getDeleteTailnetTailnetOauthAppsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTailnetTailnetOauthAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .tailnet(params)
        ['oauth-apps'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTailnetTailnetOauthAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tailnet>[0],
  params2: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['delete']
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
  const mutationDefaults = getDeleteTailnetTailnetOauthAppsAppIdMutationOptions<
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

export function getOrganizationsOrganizationTailnetsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization}/tailnets', params, keyArgs] as const
}

export function getOrganizationsOrganizationTailnetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationTailnetsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationTailnetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .tailnets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationTailnets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationTailnetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationTailnetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationTailnets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationTailnetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationTailnetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationTailnetsMutationKey() {
  return ['organizations', '/organizations/{organization}/tailnets', 'POST'] as const
}

export function getPostOrganizationsOrganizationTailnetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationTailnetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).tailnets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationTailnets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationTailnetsMutationOptions<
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
