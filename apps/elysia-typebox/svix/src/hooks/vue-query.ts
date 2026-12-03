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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1HealthPingQueryKey() {
  return ['api', '/api/v1/health/ping'] as const
}

export function getApiV1HealthPingQueryOptions(
  options?: Parameters<typeof client.api.v1.health.ping.get>[0],
) {
  return {
    queryKey: getApiV1HealthPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.health.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HealthPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.health.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.health.ping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.health.ping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HealthPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HealthPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.health.ping.get({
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

export function getHeadApiV1HealthPingQueryKey() {
  return ['api', '/api/v1/health/ping'] as const
}

export function getHeadApiV1HealthPingQueryOptions(
  options?: Parameters<typeof client.api.v1.health.ping.head>[0],
) {
  return {
    queryKey: getHeadApiV1HealthPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.health.ping.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1HealthPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.health.ping.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.health.ping.head>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.health.ping.head>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1HealthPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadApiV1HealthPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.health.ping.head({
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

export function getApiV1HealthQueryKey() {
  return ['api', '/api/v1/health'] as const
}

export function getApiV1HealthQueryOptions(
  options?: Parameters<typeof client.api.v1.health.get>[0],
) {
  return {
    queryKey: getApiV1HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.health.get({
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

export function getHeadApiV1HealthQueryKey() {
  return ['api', '/api/v1/health'] as const
}

export function getHeadApiV1HealthQueryOptions(
  options?: Parameters<typeof client.api.v1.health.head>[0],
) {
  return {
    queryKey: getHeadApiV1HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.health.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.health.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadApiV1HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadApiV1HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.health.head({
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

export function getPostApiV1AuthLogoutMutationKey() {
  return ['api', '/api/v1/auth/logout', 'POST'] as const
}

export function getPostApiV1AuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
      options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
            options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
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
  const mutationDefaults = getPostApiV1AuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1AuthAppPortalAccessAppIdMutationKey() {
  return ['api', '/api/v1/auth/app-portal-access/{app_id}', 'POST'] as const
}

export function getPostApiV1AuthAppPortalAccessAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.auth)['app-portal-access']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthAppPortalAccessAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.auth['app-portal-access'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuthAppPortalAccessAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.auth)['app-portal-access']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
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
  const mutationDefaults = getPostApiV1AuthAppPortalAccessAppIdMutationOptions<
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

export function getApiV1AppQueryKey(options?: Parameters<typeof client.api.v1.app.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app', keyArgs] as const
}

export function getApiV1AppQueryOptions(options?: Parameters<typeof client.api.v1.app.get>[0]) {
  return {
    queryKey: getApiV1AppQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.app.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1App<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1AppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.app.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AppQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.app.get({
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

export function getPostApiV1AppMutationKey() {
  return ['api', '/api/v1/app', 'POST'] as const
}

export function getPostApiV1AppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.app.post>[0]
      options?: Parameters<typeof client.api.v1.app.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1App<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.app.post>[0]
            options?: Parameters<typeof client.api.v1.app.post>[1]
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
  const mutationDefaults = getPostApiV1AppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
) {
  return ['api', '/api/v1/app/{app_id}', toValue(params)] as const
}

export function getApiV1AppAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AppAppIdMutationKey() {
  return ['api', '/api/v1/app/{app_id}', 'PUT'] as const
}

export function getPutApiV1AppAppIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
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
  const mutationDefaults = getPutApiV1AppAppIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AppAppIdMutationKey() {
  return ['api', '/api/v1/app/{app_id}', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1AppAppIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1AppAppIdMutationKey() {
  return ['api', '/api/v1/app/{app_id}', 'PATCH'] as const
}

export function getPatchApiV1AppAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AppAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AppAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1AppAppIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/endpoint', toValue(params), keyArgs] as const
}

export function getApiV1AppAppIdEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdEndpointQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdEndpointQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .endpoint.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdEndpointMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(toValue(params)).endpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpoint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AppAppIdEndpointEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdEndpointEndpointIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdEndpointEndpointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdEndpointEndpointIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .endpoint(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AppAppIdEndpointEndpointIdMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', 'PUT'] as const
}

export function getPutApiV1AppAppIdEndpointEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdEndpointEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']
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
  const mutationDefaults = getPutApiV1AppAppIdEndpointEndpointIdMutationOptions<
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

export function getDeleteApiV1AppAppIdEndpointEndpointIdMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdEndpointEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdEndpointEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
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
  const mutationDefaults = getDeleteApiV1AppAppIdEndpointEndpointIdMutationOptions<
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

export function getPatchApiV1AppAppIdEndpointEndpointIdMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}', 'PATCH'] as const
}

export function getPatchApiV1AppAppIdEndpointEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AppAppIdEndpointEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AppAppIdEndpointEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['patch']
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
  const mutationDefaults = getPatchApiV1AppAppIdEndpointEndpointIdMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdSecretQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdSecretQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdEndpointEndpointIdSecretQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdEndpointEndpointIdSecret<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdEndpointEndpointIdSecretQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .endpoint(toValue(params2))
          .secret.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdEndpointEndpointIdSecretRotateMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointEndpointIdSecretRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointEndpointIdSecretRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .secret.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointEndpointIdSecretRotate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.app>['endpoint']
                >['secret']['rotate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointEndpointIdSecretRotateMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1AppAppIdEndpointEndpointIdStatsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdEndpointEndpointIdStats<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1AppAppIdEndpointEndpointIdStatsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .endpoint(toValue(params2))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdEndpointEndpointIdSendExampleMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/send-example', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointEndpointIdSendExampleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointEndpointIdSendExampleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        ['send-example'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointEndpointIdSendExample<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['send-example']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointEndpointIdSendExampleMutationOptions<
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

export function getPostApiV1AppAppIdEndpointEndpointIdRecoverMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover', 'POST'] as const
}

export function getPostApiV1AppAppIdEndpointEndpointIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdEndpointEndpointIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .recover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdEndpointEndpointIdRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdEndpointEndpointIdRecoverMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdHeadersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdHeadersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdEndpointEndpointIdHeadersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .headers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdEndpointEndpointIdHeaders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdHeadersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdEndpointEndpointIdHeadersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .endpoint(toValue(params2))
          .headers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AppAppIdEndpointEndpointIdHeadersMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers', 'PUT'] as const
}

export function getPutApiV1AppAppIdEndpointEndpointIdHeadersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppAppIdEndpointEndpointIdHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .headers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppAppIdEndpointEndpointIdHeaders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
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
  const mutationDefaults = getPutApiV1AppAppIdEndpointEndpointIdHeadersMutationOptions<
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

export function getPatchApiV1AppAppIdEndpointEndpointIdHeadersMutationKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers', 'PATCH'] as const
}

export function getPatchApiV1AppAppIdEndpointEndpointIdHeadersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1AppAppIdEndpointEndpointIdHeadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .headers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1AppAppIdEndpointEndpointIdHeaders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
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
  const mutationDefaults = getPatchApiV1AppAppIdEndpointEndpointIdHeadersMutationOptions<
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

export function getApiV1EventTypeQueryKey(
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/event-type', keyArgs] as const
}

export function getApiV1EventTypeQueryOptions(
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0],
) {
  return {
    queryKey: getApiV1EventTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['event-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EventType<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EventTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EventTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['event-type'].get({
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

export function getPostApiV1EventTypeMutationKey() {
  return ['api', '/api/v1/event-type', 'POST'] as const
}

export function getPostApiV1EventTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EventTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EventType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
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
  const mutationDefaults = getPostApiV1EventTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EventTypeEventTypeNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>,
) {
  return ['api', '/api/v1/event-type/{event_type_name}', toValue(params)] as const
}

export function getApiV1EventTypeEventTypeNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EventTypeEventTypeNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['event-type'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EventTypeEventTypeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EventTypeEventTypeNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EventTypeEventTypeNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['event-type'](toValue(params)).get({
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

export function getPutApiV1EventTypeEventTypeNameMutationKey() {
  return ['api', '/api/v1/event-type/{event_type_name}', 'PUT'] as const
}

export function getPutApiV1EventTypeEventTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EventTypeEventTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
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
  const mutationDefaults = getPutApiV1EventTypeEventTypeNameMutationOptions<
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

export function getDeleteApiV1EventTypeEventTypeNameMutationKey() {
  return ['api', '/api/v1/event-type/{event_type_name}', 'DELETE'] as const
}

export function getDeleteApiV1EventTypeEventTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EventTypeEventTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1EventTypeEventTypeNameMutationOptions<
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

export function getPatchApiV1EventTypeEventTypeNameMutationKey() {
  return ['api', '/api/v1/event-type/{event_type_name}', 'PATCH'] as const
}

export function getPatchApiV1EventTypeEventTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1EventTypeEventTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['event-type'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1EventTypeEventTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['event-type']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1EventTypeEventTypeNameMutationOptions<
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

export function getApiV1AppAppIdMsgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg', toValue(params), keyArgs] as const
}

export function getApiV1AppAppIdMsgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdMsgQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdMsg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdMsgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdMsgQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .msg.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdMsgMutationKey() {
  return ['api', '/api/v1/app/{app_id}/msg', 'POST'] as const
}

export function getPostApiV1AppAppIdMsgMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdMsgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.app(toValue(params)).msg.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdMsg<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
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
  const mutationDefaults = getPostApiV1AppAppIdMsgMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AppAppIdMsgMsgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdMsgMsgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdMsgMsgIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdMsgMsgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdMsgMsgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppAppIdMsgMsgIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .msg(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1AppAppIdMsgMsgIdContentMutationKey() {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/content', 'DELETE'] as const
}

export function getDeleteApiV1AppAppIdMsgMsgIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdMsgMsgIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg(toValue(params2))
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdMsgMsgIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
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
  const mutationDefaults = getDeleteApiV1AppAppIdMsgMsgIdContentMutationOptions<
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

export function getPostApiV1AppAppIdMsgBulkExpungeMutationKey() {
  return ['api', '/api/v1/app/{app_id}/msg/bulk-expunge', 'POST'] as const
}

export function getPostApiV1AppAppIdMsgBulkExpungeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdMsgBulkExpungeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg['bulk-expunge'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdMsgBulkExpunge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.app>['msg']['bulk-expunge']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdMsgBulkExpungeMutationOptions<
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

export function getApiV1AppAppIdMsgMsgIdAttemptAttemptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1AppAppIdMsgMsgIdAttemptAttemptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1AppAppIdMsgMsgIdAttemptAttemptIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg(toValue(params2))
        .attempt(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdMsgMsgIdAttemptAttemptId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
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
                  ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdMsgMsgIdAttemptAttemptIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1AppAppIdMsgMsgIdAttemptAttemptIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .msg(toValue(params2))
          .attempt(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentMutationKey() {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/content',
    'DELETE',
  ] as const
}

export function getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg(toValue(params2))
        .attempt(toValue(params3))
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
                >['content']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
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
  const mutationDefaults = getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentMutationOptions<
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

export function getApiV1AppAppIdMsgMsgIdEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/endpoint',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdMsgMsgIdEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdMsgMsgIdEndpointQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg(toValue(params2))
        .endpoint.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdMsgMsgIdEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdMsgMsgIdEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1AppAppIdMsgMsgIdEndpointQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .msg(toValue(params2))
          .endpoint.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendMutationKey() {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend', 'POST'] as const
}

export function getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .msg(toValue(params2))
        .endpoint(toValue(params3))
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
                >['resend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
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
  const mutationDefaults = getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendMutationOptions<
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

export function getApiV1AppAppIdEndpointEndpointIdMsgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdEndpointEndpointIdMsgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1AppAppIdEndpointEndpointIdMsgQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .endpoint(toValue(params2))
        .msg.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdEndpointEndpointIdMsg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdEndpointEndpointIdMsgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1AppAppIdEndpointEndpointIdMsgQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .endpoint(toValue(params2))
          .msg.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1AppAppIdAttemptEndpointEndpointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdAttemptEndpointEndpointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1AppAppIdAttemptEndpointEndpointIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .attempt.endpoint(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdAttemptEndpointEndpointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdAttemptEndpointEndpointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1AppAppIdAttemptEndpointEndpointIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .attempt.endpoint(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1AppAppIdAttemptMsgMsgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/attempt/msg/{msg_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1AppAppIdAttemptMsgMsgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1AppAppIdAttemptMsgMsgIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .app(toValue(params))
        .attempt.msg(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppAppIdAttemptMsgMsgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.app>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppAppIdAttemptMsgMsgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1AppAppIdAttemptMsgMsgIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .app(toValue(params))
          .attempt.msg(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
