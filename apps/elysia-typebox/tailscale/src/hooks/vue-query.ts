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

export function getTailnetTailnetDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/devices', toValue(params)] as const
}

export function getTailnetTailnetDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetDevicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetDevicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTailnetTailnet<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tailnet>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        ['device-attributes'].patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: Parameters<ReturnType<typeof client.device>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['device', '/device/{deviceId}', toValue(params), keyArgs] as const
}

export function getDeviceDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: Parameters<ReturnType<typeof client.device>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeviceDeviceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .device(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeviceDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeviceDeviceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .device(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDeviceDeviceIdMutationKey() {
  return ['device', '/device/{deviceId}', 'DELETE'] as const
}

export function getDeleteDeviceDeviceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeviceDeviceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.device>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).expire.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDeviceDeviceIdRoutesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
) {
  return ['device', '/device/{deviceId}/routes', toValue(params)] as const
}

export function getDeviceDeviceIdRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: Parameters<ReturnType<typeof client.device>['routes']['get']>[0],
) {
  return {
    queryKey: computed(() => getDeviceDeviceIdRoutesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .device(toValue(params))
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['routes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceDeviceIdRoutesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDeviceDeviceIdRoutesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .device(toValue(params))
          .routes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).routes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).authorized.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).name.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).key.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client.device(toValue(params)).ip.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDeviceDeviceIdAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
) {
  return ['device', '/device/{deviceId}/attributes', toValue(params)] as const
}

export function getDeviceDeviceIdAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: Parameters<ReturnType<typeof client.device>['attributes']['get']>[0],
) {
  return {
    queryKey: computed(() => getDeviceDeviceIdAttributesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .device(toValue(params))
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['attributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceDeviceIdAttributesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDeviceDeviceIdAttributesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .device(toValue(params))
          .attributes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.device>['attributes']>[0]>,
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
      const { data, error } = await client
        .device(toValue(params))
        .attributes(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.device>['attributes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.device>['attributes']>[0]>,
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
      const { data, error } = await client
        .device(toValue(params))
        .attributes(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.device>['attributes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.device>['attributes']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.device>['attributes']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
) {
  return ['device', '/device/{deviceId}/device-invites', toValue(params)] as const
}

export function getDeviceDeviceIdDeviceInvitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: Parameters<ReturnType<typeof client.device>['device-invites']['get']>[0],
) {
  return {
    queryKey: computed(() => getDeviceDeviceIdDeviceInvitesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .device(toValue(params))
        ['device-invites'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.device>['device-invites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceDeviceIdDeviceInvitesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDeviceDeviceIdDeviceInvitesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .device(toValue(params))
          ['device-invites'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>) {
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
      const { data, error } = await client
        .device(toValue(params))
        ['device-invites'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.device>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetUserInvitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/user-invites', toValue(params)] as const
}

export function getTailnetTailnetUserInvitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['user-invites']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetUserInvitesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        ['user-invites'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['user-invites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetUserInvitesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetUserInvitesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          ['user-invites'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        ['user-invites'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>,
) {
  return ['user-invites', '/user-invites/{userInviteId}', toValue(params)] as const
}

export function getUserInvitesUserInviteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['user-invites']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserInvitesUserInviteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-invites'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserInvitesUserInviteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserInvitesUserInviteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-invites'](toValue(params)).get({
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

export function getDeleteUserInvitesUserInviteIdMutationKey() {
  return ['user-invites', '/user-invites/{userInviteId}', 'DELETE'] as const
}

export function getDeleteUserInvitesUserInviteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-invites']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>) {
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
      const { data, error } = await client['user-invites'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>) {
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
      const { data, error } = await client['user-invites'](toValue(params)).resend.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-invites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>,
) {
  return ['device-invites', '/device-invites/{deviceInviteId}', toValue(params)] as const
}

export function getDeviceInvitesDeviceInviteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['device-invites']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeviceInvitesDeviceInviteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['device-invites'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceInvitesDeviceInviteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDeviceInvitesDeviceInviteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['device-invites'](toValue(params)).get({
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

export function getDeleteDeviceInvitesDeviceInviteIdMutationKey() {
  return ['device-invites', '/device-invites/{deviceInviteId}', 'DELETE'] as const
}

export function getDeleteDeviceInvitesDeviceInviteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-invites']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>) {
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
      const { data, error } = await client['device-invites'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>) {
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
      const { data, error } = await client['device-invites'](toValue(params)).resend.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-invites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/configuration', toValue(params)] as const
}

export function getTailnetTailnetLoggingConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetLoggingConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .logging.configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tailnet>['logging']['configuration']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetLoggingConfigurationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetLoggingConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .logging.configuration.get({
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

export function getTailnetTailnetLoggingNetworkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/logging/network', toValue(params)] as const
}

export function getTailnetTailnetLoggingNetworkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['logging']['network']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetLoggingNetworkQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .logging.network.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['logging']['network']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetLoggingNetworkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetLoggingNetworkQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .logging.network.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTailnetTailnetLoggingLogTypeStreamStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/logging/{logType}/stream/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTailnetTailnetLoggingLogTypeStreamStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetLoggingLogTypeStreamStatusQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .logging(toValue(params2))
        .stream.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTailnetTailnetLoggingLogTypeStreamStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .logging(toValue(params2))
          .stream.status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTailnetTailnetLoggingLogTypeStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/logging/{logType}/stream',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTailnetTailnetLoggingLogTypeStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetLoggingLogTypeStreamQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .logging(toValue(params2))
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetLoggingLogTypeStreamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetLoggingLogTypeStreamQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .logging(toValue(params2))
          .stream.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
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
        .tailnet(toValue(params))
        .logging(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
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
        .tailnet(toValue(params))
        .logging(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['logging']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['logging']>['stream']['delete']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        ['aws-external-id'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['aws-external-id']>[0]>,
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
        .tailnet(toValue(params))
        ['aws-external-id'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['aws-external-id']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/nameservers', toValue(params)] as const
}

export function getTailnetTailnetDnsNameserversQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetDnsNameserversQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.nameservers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['nameservers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetDnsNameserversQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetDnsNameserversQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .dns.nameservers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.nameservers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/preferences', toValue(params)] as const
}

export function getTailnetTailnetDnsPreferencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetDnsPreferencesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.preferences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['preferences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetDnsPreferencesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetDnsPreferencesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .dns.preferences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.preferences.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/searchpaths', toValue(params)] as const
}

export function getTailnetTailnetDnsSearchpathsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetDnsSearchpathsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.searchpaths.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['searchpaths']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetDnsSearchpathsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetDnsSearchpathsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .dns.searchpaths.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.searchpaths.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetDnsSplitDnsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/split-dns', toValue(params)] as const
}

export function getTailnetTailnetDnsSplitDnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetDnsSplitDnsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns['split-dns'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['split-dns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetDnsSplitDnsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetDnsSplitDnsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .dns['split-dns'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns['split-dns'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns['split-dns'].patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/dns/configuration', toValue(params)] as const
}

export function getTailnetTailnetDnsConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetDnsConfigurationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetDnsConfigurationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetDnsConfigurationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .dns.configuration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .dns.configuration.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tailnet>['dns']['configuration']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tailnet>['dns']['configuration']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tailnet', '/tailnet/{tailnet}/keys', toValue(params), keyArgs] as const
}

export function getTailnetTailnetKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .keys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tailnet>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).keys.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/keys/{keyId}', toValue(params), toValue(params2)] as const
}

export function getTailnetTailnetKeysKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetKeysKeyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .keys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['keys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetKeysKeyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetKeysKeyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .keys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .keys(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .keys(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tailnet', '/tailnet/{tailnet}/acl', toValue(params), keyArgs] as const
}

export function getTailnetTailnetAclQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetAclQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['acl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetAclQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tailnet>['acl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetAclQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .acl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).acl.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).acl.preview.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).acl.validate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/posture/integrations', toValue(params)] as const
}

export function getTailnetTailnetPostureIntegrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetPostureIntegrationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .posture.integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetPostureIntegrationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetPostureIntegrationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .posture.integrations.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .posture.integrations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tailnet>['posture']['integrations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.tailnet>['posture']['integrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tailnet>['posture']['integrations']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>,
) {
  return ['posture', '/posture/integrations/{id}', toValue(params)] as const
}

export function getPostureIntegrationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>,
  options?: Parameters<ReturnType<typeof client.posture.integrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getPostureIntegrationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.posture
        .integrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.posture.integrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostureIntegrationsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPostureIntegrationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.posture
          .integrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>) {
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
      const { data, error } = await client.posture
        .integrations(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>) {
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
      const { data, error } = await client.posture
        .integrations(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.posture.integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/users', toValue(params)] as const
}

export function getTailnetTailnetUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}', toValue(params)] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).role.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).approve.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).restore.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/contacts', toValue(params)] as const
}

export function getTailnetTailnetContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['contacts']>[0]>,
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .contacts(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['contacts']>[0]>,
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
        .tailnet(toValue(params))
        .contacts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/webhooks', toValue(params)] as const
}

export function getTailnetTailnetWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetWebhooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetWebhooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetWebhooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).webhooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getWebhooksEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{endpointId}', toValue(params)] as const
}

export function getWebhooksEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksEndpointIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksEndpointIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksEndpointId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).test.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).rotate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/settings', toValue(params)] as const
}

export function getTailnetTailnetSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client.tailnet(toValue(params)).settings.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/services', toValue(params)] as const
}

export function getTailnetTailnetServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTailnetTailnetServicesServiceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTailnetTailnetServicesServiceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetServicesServiceNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .services(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetServicesServiceNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetServicesServiceNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .services(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .services(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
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
      const { data, error } = await client
        .tailnet(toValue(params))
        .services(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tailnet>['services']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}/devices',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTailnetTailnetServicesServiceNameDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetServicesServiceNameDevicesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .services(toValue(params2))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tailnet>['services']>['devices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetServicesServiceNameDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTailnetTailnetServicesServiceNameDevicesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .services(toValue(params2))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0]
  >,
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.tailnet>['services']>['device']
    >['approved']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        .services(toValue(params2))
        .device(toValue(params3))
        .approved.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          .services(toValue(params2))
          .device(toValue(params3))
          .approved.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0]
  >,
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
        .tailnet(toValue(params))
        .services(toValue(params2))
        .device(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.tailnet>['services']>['device']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTailnetTailnetOauthAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
) {
  return ['tailnet', '/tailnet/{tailnet}/oauth-apps', toValue(params)] as const
}

export function getTailnetTailnetOauthAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: Parameters<ReturnType<typeof client.tailnet>['oauth-apps']['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetOauthAppsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        ['oauth-apps'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetOauthAppsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetOauthAppsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          ['oauth-apps'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>) {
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
      const { data, error } = await client
        .tailnet(toValue(params))
        ['oauth-apps'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
) {
  return [
    'tailnet',
    '/tailnet/{tailnet}/oauth-apps/{appId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTailnetTailnetOauthAppsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTailnetTailnetOauthAppsAppIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tailnet(toValue(params))
        ['oauth-apps'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tailnet>['oauth-apps']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTailnetTailnetOauthAppsAppIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTailnetTailnetOauthAppsAppIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tailnet(toValue(params))
          ['oauth-apps'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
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
      const { data, error } = await client
        .tailnet(toValue(params))
        ['oauth-apps'](toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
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
        .tailnet(toValue(params))
        ['oauth-apps'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.tailnet>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tailnet>['oauth-apps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organization}/tailnets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationTailnetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['tailnets']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationTailnetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .tailnets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['tailnets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationTailnetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationTailnetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .tailnets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client
        .organizations(toValue(params))
        .tailnets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
