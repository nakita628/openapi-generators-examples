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

export function getApplicationKey() {
  return ['application'] as const
}

export function getAuthorizeKey() {
  return ['authorize'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getGithubKey() {
  return ['github'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getLogsSocketKey() {
  return ['logs-socket'] as const
}

export function getNewsfeedsKey() {
  return ['newsfeeds'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOrganisationsKey() {
  return ['organisations'] as const
}

export function getPasswordForgottenKey() {
  return ['password_forgotten'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSelfKey() {
  return ['self'] as const
}

export function getSummaryKey() {
  return ['summary'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getVendorKey() {
  return ['vendor'] as const
}

export function getOpenapiQueryKey() {
  return ['', '//openapi'] as const
}

export function getOpenapiQueryOptions(options?: Parameters<typeof client.openapi.get>[0]) {
  return {
    queryKey: getOpenapiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
          ReturnType<typeof getOpenapiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.openapi.get({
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

export function getApplicationAppIdEnvironmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.application>[0]>,
  options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['application', '/application/{appId}/environment', toValue(params), keyArgs] as const
}

export function getApplicationAppIdEnvironmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.application>[0]>,
  options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0],
) {
  return {
    queryKey: computed(() => getApplicationAppIdEnvironmentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .application(toValue(params))
        .environment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationAppIdEnvironment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.application>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.application>['environment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApplicationAppIdEnvironmentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.application>['environment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApplicationAppIdEnvironmentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .application(toValue(params))
          .environment.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApplicationAppIdEnvironmentMutationKey() {
  return ['application', '/application/{appId}/environment', 'PUT'] as const
}

export function getPutApplicationAppIdEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.application>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
      options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApplicationAppIdEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .application(toValue(params))
        .environment.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApplicationAppIdEnvironment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.application>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.application>['environment']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.application>['environment']['put']>[0]
            options?: Parameters<ReturnType<typeof client.application>['environment']['put']>[1]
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
  const mutationDefaults = getPutApplicationAppIdEnvironmentMutationOptions<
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

export function getPostAuthorizeMutationKey() {
  return ['authorize', '/authorize', 'POST'] as const
}

export function getPostAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authorize.post>[0]
      options?: Parameters<typeof client.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.authorize.post>[0]
            options?: Parameters<typeof client.authorize.post>[1]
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
  const mutationDefaults = getPostAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsEventSocketQueryKey() {
  return ['events', '/events/event-socket'] as const
}

export function getEventsEventSocketQueryOptions(
  options?: Parameters<(typeof client.events)['event-socket']['get']>[0],
) {
  return {
    queryKey: getEventsEventSocketQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events['event-socket'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsEventSocket<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.events)['event-socket']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsEventSocketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['event-socket']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsEventSocketQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events['event-socket'].get({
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

export function getGithubQueryKey() {
  return ['github', '/github'] as const
}

export function getGithubQueryOptions(options?: Parameters<typeof client.github.get>[0]) {
  return {
    queryKey: getGithubQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithub<
  TData = Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.get({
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

export function getGithubApplicationsQueryKey() {
  return ['github', '/github/applications'] as const
}

export function getGithubApplicationsQueryOptions(
  options?: Parameters<typeof client.github.applications.get>[0],
) {
  return {
    queryKey: getGithubApplicationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.github.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.github.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.github.applications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGithubApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubApplicationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.applications.get({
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

export function getGithubCallbackQueryKey(
  options?: Parameters<typeof client.github.callback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/callback', keyArgs] as const
}

export function getGithubCallbackQueryOptions(
  options?: Parameters<typeof client.github.callback.get>[0],
) {
  return {
    queryKey: getGithubCallbackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.callback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubCallback<
  TData = Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.callback.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.callback.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubCallbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.callback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubCallbackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.callback.get({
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

export function getGithubEmailsQueryKey() {
  return ['github', '/github/emails'] as const
}

export function getGithubEmailsQueryOptions(
  options?: Parameters<typeof client.github.emails.get>[0],
) {
  return {
    queryKey: getGithubEmailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubEmails<
  TData = Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.emails.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubEmailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.emails.get({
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

export function getGithubKeysQueryKey() {
  return ['github', '/github/keys'] as const
}

export function getGithubKeysQueryOptions(options?: Parameters<typeof client.github.keys.get>[0]) {
  return {
    queryKey: getGithubKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubKeys<
  TData = Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.keys.get({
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

export function getGithubLinkQueryKey(options?: Parameters<typeof client.github.link.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/link', keyArgs] as const
}

export function getGithubLinkQueryOptions(options?: Parameters<typeof client.github.link.get>[0]) {
  return {
    queryKey: getGithubLinkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.link.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubLink<
  TData = Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.link.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubLinkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.link.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubLinkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.link.get({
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

export function getDeleteGithubLinkMutationKey() {
  return ['github', '/github/link', 'DELETE'] as const
}

export function getDeleteGithubLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.github.link.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.github.link.delete>[0]
      options?: Parameters<typeof client.github.link.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGithubLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.github.link.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGithubLink<
  TError = Exclude<Awaited<ReturnType<typeof client.github.link.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.github.link.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.github.link.delete>[0]
            options?: Parameters<typeof client.github.link.delete>[1]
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
  const mutationDefaults = getDeleteGithubLinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGithubLoginQueryKey(options?: Parameters<typeof client.github.login.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/login', keyArgs] as const
}

export function getGithubLoginQueryOptions(
  options?: Parameters<typeof client.github.login.get>[0],
) {
  return {
    queryKey: getGithubLoginQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubLogin<
  TData = Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.login.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubLoginQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.login.get({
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

export function getPostGithubRedeployMutationKey() {
  return ['github', '/github/redeploy', 'POST'] as const
}

export function getPostGithubRedeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.github.redeploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.github.redeploy.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.github.redeploy.post>[0]
      options?: Parameters<typeof client.github.redeploy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGithubRedeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.github.redeploy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGithubRedeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.github.redeploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.github.redeploy.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.github.redeploy.post>[0]
            options?: Parameters<typeof client.github.redeploy.post>[1]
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
  const mutationDefaults = getPostGithubRedeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGithubSignupQueryKey(options?: Parameters<typeof client.github.signup.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['github', '/github/signup', keyArgs] as const
}

export function getGithubSignupQueryOptions(
  options?: Parameters<typeof client.github.signup.get>[0],
) {
  return {
    queryKey: getGithubSignupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.signup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubSignup<
  TData = Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.signup.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubSignupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.signup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubSignupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.signup.get({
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

export function getPostGithubSignupMutationKey() {
  return ['github', '/github/signup', 'POST'] as const
}

export function getPostGithubSignupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.github.signup.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.github.signup.post>[0]
      options?: Parameters<typeof client.github.signup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGithubSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.github.signup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGithubSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.github.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.github.signup.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.github.signup.post>[0]
            options?: Parameters<typeof client.github.signup.post>[1]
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
  const mutationDefaults = getPostGithubSignupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGithubUsernameQueryKey() {
  return ['github', '/github/username'] as const
}

export function getGithubUsernameQueryOptions(
  options?: Parameters<typeof client.github.username.get>[0],
) {
  return {
    queryKey: getGithubUsernameQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.github.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGithubUsername<
  TData = Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.github.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.github.username.get>>, { error: null }>['data'],
          ReturnType<typeof getGithubUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.github.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGithubUsernameQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.github.username.get({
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

export function getLogsSocketAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['logs-socket']>[0]>,
) {
  return ['logs-socket', '/logs-socket/{appId}', toValue(params)] as const
}

export function getLogsSocketAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['logs-socket']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['logs-socket']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsSocketAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['logs-socket'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsSocketAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['logs-socket']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['logs-socket']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsSocketAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['logs-socket']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsSocketAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['logs-socket'](toValue(params)).get({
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

export function getLogsDrainsQueryKey() {
  return ['logs', '/logs/drains'] as const
}

export function getLogsDrainsQueryOptions(options?: Parameters<typeof client.logs.drains.get>[0]) {
  return {
    queryKey: getLogsDrainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.drains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsDrains<
  TData = Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.drains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.drains.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsDrainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.drains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsDrainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.drains.get({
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

export function getPutLogsDrainsDrainIdMutationKey() {
  return ['logs', '/logs/drains/{drainId}', 'PUT'] as const
}

export function getPutLogsDrainsDrainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.logs.drains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
      options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLogsDrainsDrainIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.drains(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLogsDrainsDrainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs.drains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs.drains>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.logs.drains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.logs.drains>['put']>[1]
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
  const mutationDefaults = getPutLogsDrainsDrainIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogsLogsChunkedAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.logs)['logs-chunked']>[0]>,
  options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/logs-chunked/{appId}', toValue(params), keyArgs] as const
}

export function getLogsLogsChunkedAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.logs)['logs-chunked']>[0]>,
  options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsLogsChunkedAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs['logs-chunked'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsLogsChunkedAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.logs)['logs-chunked']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-chunked']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsLogsChunkedAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.logs)['logs-chunked']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsLogsChunkedAppIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs['logs-chunked'](toValue(params)).get({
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

export function getLogsLogsSocketAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.logs)['logs-socket']>[0]>,
  options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/logs-socket/{appId}', toValue(params), keyArgs] as const
}

export function getLogsLogsSocketAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.logs)['logs-socket']>[0]>,
  options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsLogsSocketAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs['logs-socket'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsLogsSocketAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.logs)['logs-socket']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.logs)['logs-socket']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsLogsSocketAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.logs)['logs-socket']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsLogsSocketAppIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs['logs-socket'](toValue(params)).get({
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

export function getLogsAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/{appId}', toValue(params), keyArgs] as const
}

export function getLogsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsAppIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLogsAppIdDrainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
) {
  return ['logs', '/logs/{appId}/drains', toValue(params)] as const
}

export function getLogsAppIdDrainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['drains']['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsAppIdDrainsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .drains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsAppIdDrains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsAppIdDrainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsAppIdDrainsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .drains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLogsAppIdDrainsMutationKey() {
  return ['logs', '/logs/{appId}/drains', 'POST'] as const
}

export function getPostLogsAppIdDrainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogsAppIdDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs(toValue(params)).drains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['drains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.logs>['drains']['post']>[1]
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
  const mutationDefaults = getPostLogsAppIdDrainsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogsAppIdDrainsIdOrUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.logs>['drains']>[0]>,
) {
  return ['logs', '/logs/{appId}/drains/:idOrUrl', toValue(params), toValue(params2)] as const
}

export function getLogsAppIdDrainsIdOrUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.logs>['drains']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsAppIdDrainsIdOrUrlQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .drains(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsAppIdDrainsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.logs>['drains']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsAppIdDrainsIdOrUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsAppIdDrainsIdOrUrlQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .drains(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLogsAppIdDrainsIdOrUrlMutationKey() {
  return ['logs', '/logs/{appId}/drains/:idOrUrl', 'DELETE'] as const
}

export function getDeleteLogsAppIdDrainsIdOrUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.logs>['drains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLogsAppIdDrainsIdOrUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .logs(toValue(params))
        .drains(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.logs>['drains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.logs>['drains']>['delete']>[1]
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
  const mutationDefaults = getDeleteLogsAppIdDrainsIdOrUrlMutationOptions<TError, TOnMutateResult>(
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

export function getLogsAppIdSseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
) {
  return ['logs', '/logs/{appId}/sse', toValue(params)] as const
}

export function getLogsAppIdSseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.logs>['sse']['get']>[0],
) {
  return {
    queryKey: computed(() => getLogsAppIdSseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .logs(toValue(params))
        .sse.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogsAppIdSse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.logs>['sse']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogsAppIdSseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['sse']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogsAppIdSseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .logs(toValue(params))
          .sse.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNewsfeedsBlogQueryKey() {
  return ['newsfeeds', '/newsfeeds/blog'] as const
}

export function getNewsfeedsBlogQueryOptions(
  options?: Parameters<typeof client.newsfeeds.blog.get>[0],
) {
  return {
    queryKey: getNewsfeedsBlogQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.newsfeeds.blog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewsfeedsBlog<
  TData = Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.newsfeeds.blog.get>>, { error: null }>['data'],
          ReturnType<typeof getNewsfeedsBlogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.newsfeeds.blog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewsfeedsBlogQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.newsfeeds.blog.get({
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

export function getNewsfeedsEngineeringQueryKey() {
  return ['newsfeeds', '/newsfeeds/engineering'] as const
}

export function getNewsfeedsEngineeringQueryOptions(
  options?: Parameters<typeof client.newsfeeds.engineering.get>[0],
) {
  return {
    queryKey: getNewsfeedsEngineeringQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.newsfeeds.engineering.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNewsfeedsEngineering<
  TData = Extract<
    Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.newsfeeds.engineering.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNewsfeedsEngineeringQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.newsfeeds.engineering.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNewsfeedsEngineeringQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.newsfeeds.engineering.get({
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

export function getNotificationsEmailhooksOwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
) {
  return ['notifications', '/notifications/emailhooks/{ownerId}', toValue(params)] as const
}

export function getNotificationsEmailhooksOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsEmailhooksOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications
        .emailhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsEmailhooksOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsEmailhooksOwnerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationsEmailhooksOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications
          .emailhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNotificationsEmailhooksOwnerIdMutationKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}', 'POST'] as const
}

export function getPostNotificationsEmailhooksOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsEmailhooksOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .emailhooks(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsEmailhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.emailhooks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.emailhooks>['post']>[1]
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
  const mutationDefaults = getPostNotificationsEmailhooksOwnerIdMutationOptions<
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

export function getPutNotificationsEmailhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}/:id', 'PUT'] as const
}

export function getPutNotificationsEmailhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.emailhooks>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsEmailhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .emailhooks(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsEmailhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.emailhooks>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['put']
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
  const mutationDefaults = getPutNotificationsEmailhooksOwnerIdIdMutationOptions<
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

export function getDeleteNotificationsEmailhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/emailhooks/{ownerId}/:id', 'DELETE'] as const
}

export function getDeleteNotificationsEmailhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.emailhooks>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsEmailhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .emailhooks(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsEmailhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.emailhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.emailhooks>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.emailhooks>>['delete']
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
  const mutationDefaults = getDeleteNotificationsEmailhooksOwnerIdIdMutationOptions<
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

export function getNotificationsInfoEventsQueryKey() {
  return ['notifications', '/notifications/info/events'] as const
}

export function getNotificationsInfoEventsQueryOptions(
  options?: Parameters<typeof client.notifications.info.events.get>[0],
) {
  return {
    queryKey: getNotificationsInfoEventsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.info.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsInfoEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.info.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.info.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.info.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.info.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsInfoEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.info.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsInfoEventsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.info.events.get({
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

export function getNotificationsInfoWebhookformatsQueryKey() {
  return ['notifications', '/notifications/info/webhookformats'] as const
}

export function getNotificationsInfoWebhookformatsQueryOptions(
  options?: Parameters<typeof client.notifications.info.webhookformats.get>[0],
) {
  return {
    queryKey: getNotificationsInfoWebhookformatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.info.webhookformats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsInfoWebhookformats<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.info.webhookformats.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsInfoWebhookformatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.info.webhookformats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsInfoWebhookformatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.info.webhookformats.get({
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

export function getNotificationsWebhooksOwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
) {
  return ['notifications', '/notifications/webhooks/{ownerId}', toValue(params)] as const
}

export function getNotificationsWebhooksOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.notifications.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsWebhooksOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsWebhooksOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsWebhooksOwnerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationsWebhooksOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNotificationsWebhooksOwnerIdMutationKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}', 'POST'] as const
}

export function getPostNotificationsWebhooksOwnerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsWebhooksOwnerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .webhooks(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsWebhooksOwnerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.webhooks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.webhooks>['post']>[1]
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
  const mutationDefaults = getPostNotificationsWebhooksOwnerIdMutationOptions<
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

export function getPutNotificationsWebhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}/:id', 'PUT'] as const
}

export function getPutNotificationsWebhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.webhooks>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsWebhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .webhooks(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsWebhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.webhooks>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['put']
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
  const mutationDefaults = getPutNotificationsWebhooksOwnerIdIdMutationOptions<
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

export function getDeleteNotificationsWebhooksOwnerIdIdMutationKey() {
  return ['notifications', '/notifications/webhooks/{ownerId}/:id', 'DELETE'] as const
}

export function getDeleteNotificationsWebhooksOwnerIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.webhooks>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsWebhooksOwnerIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications
        .webhooks(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsWebhooksOwnerIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.webhooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notifications.webhooks>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.notifications.webhooks>>['delete']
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
  const mutationDefaults = getDeleteNotificationsWebhooksOwnerIdIdMutationOptions<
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

export function getPostOauthAccessTokenMutationKey() {
  return ['oauth', '/oauth/access_token', 'POST'] as const
}

export function getPostOauthAccessTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.access_token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.access_token.post>[0]
      options?: Parameters<typeof client.oauth.access_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.access_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.access_token.post>[0]
            options?: Parameters<typeof client.oauth.access_token.post>[1]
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
  const mutationDefaults = getPostOauthAccessTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthAccessTokenQueryMutationKey() {
  return ['oauth', '/oauth/access_token_query', 'POST'] as const
}

export function getPostOauthAccessTokenQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.access_token_query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.access_token_query.post>[0]
      options?: Parameters<typeof client.oauth.access_token_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAccessTokenQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.access_token_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthAccessTokenQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.access_token_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.access_token_query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.access_token_query.post>[0]
            options?: Parameters<typeof client.oauth.access_token_query.post>[1]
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
  const mutationDefaults = getPostOauthAccessTokenQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthAuthorizeQueryKey(
  options?: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions(
  options?: Parameters<typeof client.oauth.authorize.get>[0],
) {
  return {
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          ReturnType<typeof getOauthAuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthAuthorizeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.authorize.get({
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

export function getPostOauthAuthorizeMutationKey() {
  return ['oauth', '/oauth/authorize', 'POST'] as const
}

export function getPostOauthAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.authorize.post>[0]
      options?: Parameters<typeof client.oauth.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.authorize.post>[0]
            options?: Parameters<typeof client.oauth.authorize.post>[1]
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
  const mutationDefaults = getPostOauthAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthRequestTokenMutationKey() {
  return ['oauth', '/oauth/request_token', 'POST'] as const
}

export function getPostOauthRequestTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.request_token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.request_token.post>[0]
      options?: Parameters<typeof client.oauth.request_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRequestTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.request_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthRequestToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.request_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.request_token.post>[0]
            options?: Parameters<typeof client.oauth.request_token.post>[1]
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
  const mutationDefaults = getPostOauthRequestTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthRequestTokenQueryMutationKey() {
  return ['oauth', '/oauth/request_token_query', 'POST'] as const
}

export function getPostOauthRequestTokenQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.request_token_query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.request_token_query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.oauth.request_token_query.post>[0]
      options?: Parameters<typeof client.oauth.request_token_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRequestTokenQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.request_token_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthRequestTokenQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.oauth.request_token_query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.request_token_query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.oauth.request_token_query.post>[0]
            options?: Parameters<typeof client.oauth.request_token_query.post>[1]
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
  const mutationDefaults = getPostOauthRequestTokenQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauthRightsQueryKey() {
  return ['oauth', '/oauth/rights'] as const
}

export function getOauthRightsQueryOptions(
  options?: Parameters<typeof client.oauth.rights.get>[0],
) {
  return {
    queryKey: getOauthRightsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.rights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthRights<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.rights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.oauth.rights.get>>, { error: null }>['data'],
          ReturnType<typeof getOauthRightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oauth.rights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthRightsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.rights.get({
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

export function getOrganisationsQueryKey(options?: Parameters<typeof client.organisations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations', keyArgs] as const
}

export function getOrganisationsQueryOptions(
  options?: Parameters<typeof client.organisations.get>[0],
) {
  return {
    queryKey: getOrganisationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organisations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisations<
  TData = Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organisations.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganisationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organisations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganisationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organisations.get({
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

export function getPostOrganisationsMutationKey() {
  return ['organisations', '/organisations', 'POST'] as const
}

export function getPostOrganisationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organisations.post>[0]
      options?: Parameters<typeof client.organisations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisations<
  TError = Exclude<Awaited<ReturnType<typeof client.organisations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organisations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organisations.post>[0]
            options?: Parameters<typeof client.organisations.post>[1]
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
  const mutationDefaults = getPostOrganisationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}', toValue(params)] as const
}

export function getOrganisationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdMutationKey() {
  return ['organisations', '/organisations/{id}', 'PUT'] as const
}

export function getPutOrganisationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['put']>[1]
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
  const mutationDefaults = getPutOrganisationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsIdMutationKey() {
  return ['organisations', '/organisations/{id}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organisations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['delete']>[1]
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
  const mutationDefaults = getDeleteOrganisationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonprovidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/addonproviders', toValue(params)] as const
}

export function getOrganisationsIdAddonprovidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonprovidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonproviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonprovidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdAddonprovidersMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders', 'POST'] as const
}

export function getPostOrganisationsIdAddonprovidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddonproviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addonproviders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['addonproviders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['addonproviders']['post']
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
  const mutationDefaults = getPostOrganisationsIdAddonprovidersMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonprovidersProviderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonprovidersProviderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonprovidersProviderIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdAddonprovidersProviderIdMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}', 'PUT'] as const
}

export function getPutOrganisationsIdAddonprovidersProviderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonprovidersProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['put']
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
  const mutationDefaults = getPutOrganisationsIdAddonprovidersProviderIdMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonprovidersProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdAddonprovidersProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdAddonprovidersProviderIdMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdFeaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonprovidersProviderIdFeatures<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['features']['get']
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
                  ReturnType<typeof client.organisations>['addonproviders']
                >['features']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonprovidersProviderIdFeaturesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders(toValue(params2))
          .features.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features',
    'POST',
  ] as const
}

export function getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .features.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddonprovidersProviderIdFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['features']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['features']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['features']['post']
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
  const mutationDefaults = getPostOrganisationsIdAddonprovidersProviderIdFeaturesMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/features/{featureId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .features(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['features']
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
    getDeleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdPlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdPlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonprovidersProviderIdPlansQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonprovidersProviderIdPlans<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['plans']['get']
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
                  ReturnType<typeof client.organisations>['addonproviders']
                >['plans']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonprovidersProviderIdPlansQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders(toValue(params2))
          .plans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdAddonprovidersProviderIdPlansMutationKey() {
  return ['organisations', '/organisations/{id}/addonproviders/{providerId}/plans', 'POST'] as const
}

export function getPostOrganisationsIdAddonprovidersProviderIdPlansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersProviderIdPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddonprovidersProviderIdPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['plans']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']['post']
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
  const mutationDefaults = getPostOrganisationsIdAddonprovidersProviderIdPlansMutationOptions<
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

export function getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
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
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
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
        getOrganisationsIdAddonprovidersProviderIdPlansPlanIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders(toValue(params2))
          .plans(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['put']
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
  const mutationDefaults = getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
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

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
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
    getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdMutationOptions<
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

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['features']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans(toValue(params3))
        .features(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['features']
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
                    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                  >['features']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['put']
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
    getPutOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/plans/{planId}/features/{featureName}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['features']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
            >['features']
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
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .plans(toValue(params3))
        .features(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
          >['features']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
      >['features']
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
                    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                  >['features']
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
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['plans']
                >['features']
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
    getDeleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonprovidersProviderIdSsoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/sso',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdSsoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonprovidersProviderIdSsoQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .sso.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonprovidersProviderIdSso<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdSsoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['sso']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonprovidersProviderIdSsoQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders(toValue(params2))
          .sso.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonprovidersProviderIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/tags',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonprovidersProviderIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonprovidersProviderIdTagsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonprovidersProviderIdTags<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonprovidersProviderIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonprovidersProviderIdTagsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addonproviders(toValue(params2))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdAddonprovidersProviderIdTestersMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/addonproviders/{providerId}/testers',
    'POST',
  ] as const
}

export function getPostOrganisationsIdAddonprovidersProviderIdTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonprovidersProviderIdTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addonproviders(toValue(params2))
        .testers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddonprovidersProviderIdTesters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addonproviders']>['testers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['addonproviders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['addonproviders']
                >['testers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['testers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['addonproviders']
              >['testers']['post']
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
  const mutationDefaults = getPostOrganisationsIdAddonprovidersProviderIdTestersMutationOptions<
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

export function getOrganisationsIdAddonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/addons', toValue(params)] as const
}

export function getOrganisationsIdAddonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdAddonsMutationKey() {
  return ['organisations', '/organisations/{id}/addons', 'POST'] as const
}

export function getPostOrganisationsIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(toValue(params)).addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['addons']['post']>[1]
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
  const mutationDefaults = getPostOrganisationsIdAddonsMutationOptions<TError, TOnMutateResult>(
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

export function getPostOrganisationsIdAddonsPreordersMutationKey() {
  return ['organisations', '/organisations/{id}/addons/preorders', 'POST'] as const
}

export function getPostOrganisationsIdAddonsPreordersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['addons']['preorders']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['addons']['preorders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonsPreordersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons.preorders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddonsPreorders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['addons']['preorders']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organisations>['addons']['preorders']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['addons']['preorders']['post']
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
  const mutationDefaults = getPostOrganisationsIdAddonsPreordersMutationOptions<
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

export function getOrganisationsIdAddonsAddonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsAddonIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonsAddonIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdAddonsAddonIdMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}', 'PUT'] as const
}

export function getPutOrganisationsIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['put']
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
  const mutationDefaults = getPutOrganisationsIdAddonsAddonIdMutationOptions<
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

export function getDeleteOrganisationsIdAddonsAddonIdMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdAddonsAddonIdMutationOptions<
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

export function getOrganisationsIdAddonsAddonIdApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/applications',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsAddonIdApplicationsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdApplications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['applications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonsAddonIdApplicationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .applications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonsAddonIdEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/env',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsAddonIdEnvQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdEnv<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonsAddonIdEnvQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonsAddonIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/instances',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganisationsIdAddonsAddonIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonsAddonIdInstancesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdInstances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonsAddonIdInstancesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/instances/{instanceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .instances(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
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
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['instances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonsAddonIdInstancesInstanceIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .instances(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonsAddonIdMigrationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/migrations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdMigrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsAddonIdMigrationsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .migrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdMigrations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdMigrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonsAddonIdMigrationsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .migrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdAddonsAddonIdMigrationsMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/migrations', 'POST'] as const
}

export function getPostOrganisationsIdAddonsAddonIdMigrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdAddonsAddonIdMigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .migrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdAddonsAddonIdMigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']['post']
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
  const mutationDefaults = getPostOrganisationsIdAddonsAddonIdMigrationsMutationOptions<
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

export function getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/migrations/{migrationId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .migrations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdMigrationsMigrationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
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
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['migrations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdAddonsAddonIdMigrationsMigrationIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .migrations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonsAddonIdSsoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/sso',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdSsoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsAddonIdSsoQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .sso.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdSso<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdSsoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['sso']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonsAddonIdSsoQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .sso.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdAddonsAddonIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/addons/{addonId}/tags',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdAddonsAddonIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdAddonsAddonIdTagsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdAddonsAddonIdTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdAddonsAddonIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdAddonsAddonIdTagsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .addons(toValue(params2))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdAddonsAddonIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags/{tag}', 'PUT'] as const
}

export function getPutOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .tags(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['put']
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
  const mutationDefaults = getPutOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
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

export function getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/addons/{addonId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .addons(toValue(params2))
        .tags(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['addons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['addons']>['tags']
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
  const mutationDefaults = getDeleteOrganisationsIdAddonsAddonIdTagsTagMutationOptions<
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

export function getOrganisationsIdApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/applications', toValue(params)] as const
}

export function getOrganisationsIdApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['applications']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdApplicationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdApplicationsMutationKey() {
  return ['organisations', '/organisations/{id}/applications', 'POST'] as const
}

export function getPostOrganisationsIdApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['applications']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['applications']['post']>[1]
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
  const mutationDefaults = getPostOrganisationsIdApplicationsMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdApplicationsAppIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdAddonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdAddonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdAddonsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdAddons<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdApplicationsAppIdAddonsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdApplicationsAppIdAddonsMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/addons', 'POST'] as const
}

export function getPostOrganisationsIdApplicationsAppIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdApplicationsAppIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['addons']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['post']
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
  const mutationDefaults = getPostOrganisationsIdApplicationsAppIdAddonsMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons/env',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdAddonsEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .addons.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdAddonsEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['addons']['env']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['addons']['env']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']['env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdAddonsEnvQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .addons.env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/addons/{addonId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .addons(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['addons']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdAddonsAddonIdMutationOptions<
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

export function getPutOrganisationsIdApplicationsAppIdBranchMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/branch', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .branch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['branch']['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdBranchMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/branches',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdBranchesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdBranches<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['branches']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['branches']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['branches']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdBranchesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .branches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdBuildflavorMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/buildflavor', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdBuildflavorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdBuildflavorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .buildflavor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdBuildflavor<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['buildflavor']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['buildflavor']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['buildflavor']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['buildflavor']['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdBuildflavorMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdDependenciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDependenciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdDependenciesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdDependencies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['dependencies']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['dependencies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDependenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdDependenciesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .dependencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/env',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDependenciesEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.organisations>['applications']
    >['dependencies']['env']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .dependencies.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdDependenciesEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['dependencies']['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['dependencies']['env']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['dependencies']['env']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['dependencies']['env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdDependenciesEnvQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .dependencies.env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .dependencies(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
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
                    ReturnType<typeof client.organisations>['applications']
                  >['dependencies']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['put']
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
    getPutOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependencies/{dependencyId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .dependencies(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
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
                    ReturnType<typeof client.organisations>['applications']
                  >['dependencies']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['dependencies']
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
    getDeleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdDependentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/dependents',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDependentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdDependentsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdDependents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['dependents']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['dependents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDependentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['dependents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdDependentsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .dependents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdApplicationsAppIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdDeploymentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['deployments']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdDeploymentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
    >[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments/{deploymentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .deployments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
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
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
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
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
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
        getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .deployments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/deployments/{deploymentId}/instances',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
          >['instances']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .deployments(toValue(params3))
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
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
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
                >['instances']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['deployments']
              >['instances']['delete']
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
    getDeleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/env',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdEnvQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdEnv<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdApplicationsAppIdEnvQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdEnvMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/env', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdEnvMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['applications']>['env']['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdEnvMutationOptions<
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

export function getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/env/{envName}', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .env(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/env/{envName}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .env(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['env']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['env']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdExposedEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/exposed_env',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdExposedEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdExposedEnvQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .exposed_env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdExposedEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['exposed_env']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['exposed_env']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdExposedEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdExposedEnvQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .exposed_env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdExposedEnvMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/exposed_env', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdExposedEnvMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdExposedEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .exposed_env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['exposed_env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['exposed_env']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['exposed_env']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['exposed_env']['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdExposedEnvMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/instances',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdInstancesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdInstances<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdInstancesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdApplicationsAppIdInstancesMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/instances', 'POST'] as const
}

export function getPostOrganisationsIdApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['post']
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
  const mutationDefaults = getPostOrganisationsIdApplicationsAppIdInstancesMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdInstancesMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/instances', 'DELETE'] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['instances']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['instances']['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdInstancesMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/instances/{instanceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .instances(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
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
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['instances']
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
        getOrganisationsIdApplicationsAppIdInstancesInstanceIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .instances(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdApplicationsAppIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/tags',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdTagsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdTags<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdApplicationsAppIdTagsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/tags/{tag}', 'PUT'] as const
}

export function getPutOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .tags(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationKey() {
  return ['organisations', '/organisations/{id}/applications/{appId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .tags(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['tags']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdTagsTagMutationOptions<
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

export function getOrganisationsIdApplicationsAppIdVhostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdVhostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdApplicationsAppIdVhostsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .vhosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdVhosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdVhostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdApplicationsAppIdVhostsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .vhosts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.organisations>['applications']
    >['vhosts']['favourite']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .vhosts.favourite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdApplicationsAppIdVhostsFavourite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['get']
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
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organisations>['applications']
      >['vhosts']['favourite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganisationsIdApplicationsAppIdVhostsFavouriteQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .applications(toValue(params2))
          .vhosts.favourite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .vhosts.favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/favourite',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organisations>['applications']
          >['vhosts']['favourite']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .vhosts.favourite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organisations>['applications']
        >['vhosts']['favourite']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['applications']
                >['vhosts']['favourite']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organisations>['applications']
              >['vhosts']['favourite']['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    'PUT',
  ] as const
}

export function getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .vhosts(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['put']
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
  const mutationDefaults = getPutOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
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

export function getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationKey() {
  return [
    'organisations',
    '/organisations/{id}/applications/{appId}/vhosts/{domain}',
    'DELETE',
  ] as const
}

export function getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .applications(toValue(params2))
        .vhosts(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['applications']>['vhosts']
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
  const mutationDefaults = getDeleteOrganisationsIdApplicationsAppIdVhostsDomainMutationOptions<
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

export function getPutOrganisationsIdAvatarMutationKey() {
  return ['organisations', '/organisations/{id}/avatar', 'PUT'] as const
}

export function getPutOrganisationsIdAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organisations(toValue(params)).avatar.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdAvatar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['avatar']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['avatar']['put']>[1]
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
  const mutationDefaults = getPutOrganisationsIdAvatarMutationOptions<TError, TOnMutateResult>(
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

export function getOrganisationsIdConsumersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/consumers', toValue(params)] as const
}

export function getOrganisationsIdConsumersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['consumers']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdConsumersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdConsumers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdConsumersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['consumers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdConsumersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .consumers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdConsumersMutationKey() {
  return ['organisations', '/organisations/{id}/consumers', 'POST'] as const
}

export function getPostOrganisationsIdConsumersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdConsumers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['consumers']['post']>[1]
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
  const mutationDefaults = getPostOrganisationsIdConsumersMutationOptions<TError, TOnMutateResult>(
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

export function getOrganisationsIdConsumersKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/consumers/{key}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdConsumersKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdConsumersKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdConsumersKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdConsumersKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdConsumersKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .consumers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdConsumersKeyMutationKey() {
  return ['organisations', '/organisations/{id}/consumers/{key}', 'PUT'] as const
}

export function getPutOrganisationsIdConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumers(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['put']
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
  const mutationDefaults = getPutOrganisationsIdConsumersKeyMutationOptions<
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

export function getDeleteOrganisationsIdConsumersKeyMutationKey() {
  return ['organisations', '/organisations/{id}/consumers/{key}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdConsumersKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['consumers']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdConsumersKeyMutationOptions<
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

export function getOrganisationsIdConsumersKeySecretQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
) {
  return [
    'organisations',
    '/organisations/{id}/consumers/{key}/secret',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdConsumersKeySecretQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdConsumersKeySecretQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumers(toValue(params2))
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdConsumersKeySecret<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['consumers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdConsumersKeySecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['consumers']>['secret']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdConsumersKeySecretQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .consumers(toValue(params2))
          .secret.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdConsumptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organisations', '/organisations/{id}/consumptions', toValue(params), keyArgs] as const
}

export function getOrganisationsIdConsumptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdConsumptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .consumptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdConsumptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['consumptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdConsumptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['consumptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdConsumptionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .consumptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/credits', toValue(params)] as const
}

export function getOrganisationsIdCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['credits']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdCreditsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdCreditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdCreditsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/deployments', toValue(params)] as const
}

export function getOrganisationsIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdDeploymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdDeploymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/instances', toValue(params)] as const
}

export function getOrganisationsIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/members', toValue(params)] as const
}

export function getOrganisationsIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdMembersMutationKey() {
  return ['organisations', '/organisations/{id}/members', 'POST'] as const
}

export function getPostOrganisationsIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organisations>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organisations>['members']['post']>[1]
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
  const mutationDefaults = getPostOrganisationsIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrganisationsIdMembersUserIdMutationKey() {
  return ['organisations', '/organisations/{id}/members/{userId}', 'PUT'] as const
}

export function getPutOrganisationsIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .members(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['put']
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
  const mutationDefaults = getPutOrganisationsIdMembersUserIdMutationOptions<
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

export function getDeleteOrganisationsIdMembersUserIdMutationKey() {
  return ['organisations', '/organisations/{id}/members/{userId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organisations>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organisations>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['members']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdMembersUserIdMutationOptions<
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

export function getOrganisationsIdPaymentInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payment-info', toValue(params)] as const
}

export function getOrganisationsIdPaymentInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['payment-info']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        ['payment-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organisations>['payment-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payment-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          ['payment-info'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdPaymentsBillingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payments/billings', toValue(params)] as const
}

export function getOrganisationsIdPaymentsBillingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsBillingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.billings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsBillings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsBillingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsBillingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.billings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdPaymentsBillingsMutationKey() {
  return ['organisations', '/organisations/{id}/payments/billings', 'POST'] as const
}

export function getPostOrganisationsIdPaymentsBillingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organisations>['payments']['billings']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['billings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdPaymentsBillingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.billings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdPaymentsBillings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organisations>['payments']['billings']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['billings']['post']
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
  const mutationDefaults = getPostOrganisationsIdPaymentsBillingsMutationOptions<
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

export function getOrganisationsIdPaymentsBillingsUnpaidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payments/billings/unpaid', toValue(params)] as const
}

export function getOrganisationsIdPaymentsBillingsUnpaidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsBillingsUnpaidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.billings.unpaid.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsBillingsUnpaid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsBillingsUnpaidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['billings']['unpaid']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsBillingsUnpaidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.billings.unpaid.get({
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

export function getOrganisationsIdPaymentsBillingsBidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/payments/billings/{bid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdPaymentsBillingsBidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsBillingsBidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.billings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsBillingsBid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsBillingsBidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsBillingsBidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.billings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganisationsIdPaymentsBillingsBidMutationKey() {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', 'PUT'] as const
}

export function getPutOrganisationsIdPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.billings(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['put']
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
  const mutationDefaults = getPutOrganisationsIdPaymentsBillingsBidMutationOptions<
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

export function getDeleteOrganisationsIdPaymentsBillingsBidMutationKey() {
  return ['organisations', '/organisations/{id}/payments/billings/{bid}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.billings(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdPaymentsBillingsBid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['billings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.organisations>['payments']['billings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['billings']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdPaymentsBillingsBidMutationOptions<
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

export function getOrganisationsIdPaymentsFullpricePriceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0]
  >,
) {
  return [
    'organisations',
    '/organisations/{id}/payments/fullprice/{price}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganisationsIdPaymentsFullpricePriceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsFullpricePriceQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.fullprice(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsFullpricePrice<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['fullprice']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsFullpricePriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organisations>['payments']['fullprice']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsFullpricePriceQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.fullprice(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganisationsIdPaymentsMethodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payments/methods', toValue(params)] as const
}

export function getOrganisationsIdPaymentsMethodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsMethodsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsMethodsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.methods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganisationsIdPaymentsMethodsMutationKey() {
  return ['organisations', '/organisations/{id}/payments/methods', 'POST'] as const
}

export function getPostOrganisationsIdPaymentsMethodsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organisations>['payments']['methods']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['methods']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganisationsIdPaymentsMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganisationsIdPaymentsMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['post']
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
  const mutationDefaults = getPostOrganisationsIdPaymentsMethodsMutationOptions<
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

export function getOrganisationsIdPaymentsMethodsDefaultQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payments/methods/default', toValue(params)] as const
}

export function getOrganisationsIdPaymentsMethodsDefaultQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsMethodsDefaultQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.methods.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsMethodsDefault<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsMethodsDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['methods']['default']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsMethodsDefaultQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.methods.default.get({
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

export function getPutOrganisationsIdPaymentsMethodsDefaultMutationKey() {
  return ['organisations', '/organisations/{id}/payments/methods/default', 'PUT'] as const
}

export function getPutOrganisationsIdPaymentsMethodsDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdPaymentsMethodsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.methods.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['methods']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['methods']['default']['put']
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
  const mutationDefaults = getPutOrganisationsIdPaymentsMethodsDefaultMutationOptions<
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

export function getDeleteOrganisationsIdPaymentsMethodsMIdMutationKey() {
  return ['organisations', '/organisations/{id}/payments/methods/{mId}', 'DELETE'] as const
}

export function getDeleteOrganisationsIdPaymentsMethodsMIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['methods']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdPaymentsMethodsMIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.methods(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdPaymentsMethodsMId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organisations>['payments']['methods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organisations>['payments']['methods']>['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdPaymentsMethodsMIdMutationOptions<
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

export function getOrganisationsIdPaymentsMonthlyinvoiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payments/monthlyinvoice', toValue(params)] as const
}

export function getOrganisationsIdPaymentsMonthlyinvoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsMonthlyinvoiceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.monthlyinvoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsMonthlyinvoice<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsMonthlyinvoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsMonthlyinvoiceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.monthlyinvoice.get({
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

export function getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationKey() {
  return ['organisations', '/organisations/{id}/payments/monthlyinvoice/maxcredit', 'PUT'] as const
}

export function getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.monthlyinvoice.maxcredit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganisationsIdPaymentsMonthlyinvoiceMaxcredit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organisations>['payments']['monthlyinvoice']['maxcredit']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.organisations
                >['payments']['monthlyinvoice']['maxcredit']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.organisations
              >['payments']['monthlyinvoice']['maxcredit']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.organisations
              >['payments']['monthlyinvoice']['maxcredit']['put']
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
  const mutationDefaults = getPutOrganisationsIdPaymentsMonthlyinvoiceMaxcreditMutationOptions<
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

export function getOrganisationsIdPaymentsRecurringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
) {
  return ['organisations', '/organisations/{id}/payments/recurring', toValue(params)] as const
}

export function getOrganisationsIdPaymentsRecurringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: Parameters<ReturnType<typeof client.organisations>['payments']['recurring']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganisationsIdPaymentsRecurringQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.recurring.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganisationsIdPaymentsRecurring<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganisationsIdPaymentsRecurringQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organisations>['payments']['recurring']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganisationsIdPaymentsRecurringQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organisations(toValue(params))
          .payments.recurring.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganisationsIdPaymentsRecurringMutationKey() {
  return ['organisations', '/organisations/{id}/payments/recurring', 'DELETE'] as const
}

export function getDeleteOrganisationsIdPaymentsRecurringMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.organisations>['payments']['recurring']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organisations>['payments']['recurring']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganisationsIdPaymentsRecurringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organisations(toValue(params))
        .payments.recurring.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganisationsIdPaymentsRecurring<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organisations>['payments']['recurring']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organisations>['payments']['recurring']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organisations>['payments']['recurring']['delete']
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
  const mutationDefaults = getDeleteOrganisationsIdPaymentsRecurringMutationOptions<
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

export function getPasswordForgottenQueryKey() {
  return ['password_forgotten', '/password_forgotten'] as const
}

export function getPasswordForgottenQueryOptions(
  options?: Parameters<typeof client.password_forgotten.get>[0],
) {
  return {
    queryKey: getPasswordForgottenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.password_forgotten.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePasswordForgotten<
  TData = Extract<
    Awaited<ReturnType<typeof client.password_forgotten.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.password_forgotten.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.password_forgotten.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPasswordForgottenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.password_forgotten.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPasswordForgottenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.password_forgotten.get({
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

export function getPostPasswordForgottenMutationKey() {
  return ['password_forgotten', '/password_forgotten', 'POST'] as const
}

export function getPostPasswordForgottenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.password_forgotten.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.password_forgotten.post>[0]
      options?: Parameters<typeof client.password_forgotten.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordForgottenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_forgotten.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPasswordForgotten<
  TError = Exclude<Awaited<ReturnType<typeof client.password_forgotten.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.password_forgotten.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.password_forgotten.post>[0]
            options?: Parameters<typeof client.password_forgotten.post>[1]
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
  const mutationDefaults = getPostPasswordForgottenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPasswordForgottenKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.password_forgotten>[0]>,
) {
  return ['password_forgotten', '/password_forgotten/{key}', toValue(params)] as const
}

export function getPasswordForgottenKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.password_forgotten>[0]>,
  options?: Parameters<ReturnType<typeof client.password_forgotten>['get']>[0],
) {
  return {
    queryKey: computed(() => getPasswordForgottenKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .password_forgotten(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePasswordForgottenKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.password_forgotten>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPasswordForgottenKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.password_forgotten>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPasswordForgottenKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .password_forgotten(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPasswordForgottenKeyMutationKey() {
  return ['password_forgotten', '/password_forgotten/{key}', 'POST'] as const
}

export function getPostPasswordForgottenKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.password_forgotten>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
      options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordForgottenKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password_forgotten(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPasswordForgottenKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.password_forgotten>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.password_forgotten>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[0]
            options?: Parameters<ReturnType<typeof client.password_forgotten>['post']>[1]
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
  const mutationDefaults = getPostPasswordForgottenKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPaymentsAssetsPayButtonTokenButtonPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.assets.pay_button>[0]>,
) {
  return ['payments', '/payments/assets/pay_button/{token}/button.png', toValue(params)] as const
}

export function getPaymentsAssetsPayButtonTokenButtonPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.assets.pay_button>[0]>,
  options?: Parameters<
    ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getPaymentsAssetsPayButtonTokenButtonPngQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payments.assets
        .pay_button(toValue(params))
        ['button.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsAssetsPayButtonTokenButtonPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.assets.pay_button>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsAssetsPayButtonTokenButtonPngQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.payments.assets.pay_button>['button.png']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentsAssetsPayButtonTokenButtonPngQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payments.assets
          .pay_button(toValue(params))
          ['button.png'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentsCouponsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.coupons>[0]>,
) {
  return ['payments', '/payments/coupons/{name}', toValue(params)] as const
}

export function getPaymentsCouponsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.coupons>[0]>,
  options?: Parameters<ReturnType<typeof client.payments.coupons>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentsCouponsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payments
        .coupons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsCouponsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.coupons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments.coupons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsCouponsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.coupons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentsCouponsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payments
          .coupons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPaymentsProvidersQueryKey() {
  return ['payments', '/payments/providers'] as const
}

export function getPaymentsProvidersQueryOptions(
  options?: Parameters<typeof client.payments.providers.get>[0],
) {
  return {
    queryKey: getPaymentsProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payments.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.payments.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.payments.providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentsProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payments.providers.get({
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

export function getPaymentsTokensStripeQueryKey() {
  return ['payments', '/payments/tokens/stripe'] as const
}

export function getPaymentsTokensStripeQueryOptions(
  options?: Parameters<typeof client.payments.tokens.stripe.get>[0],
) {
  return {
    queryKey: getPaymentsTokensStripeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payments.tokens.stripe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsTokensStripe<
  TData = Extract<
    Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.payments.tokens.stripe.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsTokensStripeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.tokens.stripe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentsTokensStripeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payments.tokens.stripe.get({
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

export function getPostPaymentsBidEndStripeMutationKey() {
  return ['payments', '/payments/{bid}/end/stripe', 'POST'] as const
}

export function getPostPaymentsBidEndStripeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsBidEndStripeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments(toValue(params)).end.stripe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsBidEndStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['end']['stripe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['end']['stripe']['post']>[1]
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
  const mutationDefaults = getPostPaymentsBidEndStripeMutationOptions<TError, TOnMutateResult>(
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

export function getProductsAddonprovidersQueryKey() {
  return ['products', '/products/addonproviders'] as const
}

export function getProductsAddonprovidersQueryOptions(
  options?: Parameters<typeof client.products.addonproviders.get>[0],
) {
  return {
    queryKey: getProductsAddonprovidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.addonproviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsAddonproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.addonproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.addonproviders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.addonproviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.addonproviders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsAddonprovidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.addonproviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsAddonprovidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.addonproviders.get({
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

export function getProductsAddonprovidersProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.addonproviders>[0]>,
) {
  return ['products', '/products/addonproviders/{provider_id}', toValue(params)] as const
}

export function getProductsAddonprovidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.addonproviders>[0]>,
  options?: Parameters<ReturnType<typeof client.products.addonproviders>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsAddonprovidersProviderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .addonproviders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsAddonprovidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products.addonproviders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsAddonprovidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsAddonprovidersProviderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .addonproviders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsAddonprovidersProviderIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.addonproviders>[0]>,
) {
  return ['products', '/products/addonproviders/{provider_id}/versions', toValue(params)] as const
}

export function getProductsAddonprovidersProviderIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.addonproviders>[0]>,
  options?: Parameters<ReturnType<typeof client.products.addonproviders>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsAddonprovidersProviderIdVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .addonproviders(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsAddonprovidersProviderIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products.addonproviders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.products.addonproviders>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsAddonprovidersProviderIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.addonproviders>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsAddonprovidersProviderIdVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .addonproviders(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsCountriesQueryKey() {
  return ['products', '/products/countries'] as const
}

export function getProductsCountriesQueryOptions(
  options?: Parameters<typeof client.products.countries.get>[0],
) {
  return {
    queryKey: getProductsCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.countries.get({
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

export function getProductsCountrycodesQueryKey() {
  return ['products', '/products/countrycodes'] as const
}

export function getProductsCountrycodesQueryOptions(
  options?: Parameters<typeof client.products.countrycodes.get>[0],
) {
  return {
    queryKey: getProductsCountrycodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.countrycodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsCountrycodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.countrycodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.countrycodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.countrycodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.countrycodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsCountrycodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.countrycodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsCountrycodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.countrycodes.get({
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

export function getProductsInstancesQueryKey(
  options?: Parameters<typeof client.products.instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/instances', keyArgs] as const
}

export function getProductsInstancesQueryOptions(
  options?: Parameters<typeof client.products.instances.get>[0],
) {
  return {
    queryKey: getProductsInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.instances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.instances.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.instances.get({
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

export function getProductsMfaKindsQueryKey() {
  return ['products', '/products/mfa_kinds'] as const
}

export function getProductsMfaKindsQueryOptions(
  options?: Parameters<typeof client.products.mfa_kinds.get>[0],
) {
  return {
    queryKey: getProductsMfaKindsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.mfa_kinds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsMfaKinds<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.mfa_kinds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.mfa_kinds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.mfa_kinds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.mfa_kinds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsMfaKindsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.mfa_kinds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsMfaKindsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.mfa_kinds.get({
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

export function getProductsPackagesQueryKey(
  options?: Parameters<typeof client.products.packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products/packages', keyArgs] as const
}

export function getProductsPackagesQueryOptions(
  options?: Parameters<typeof client.products.packages.get>[0],
) {
  return {
    queryKey: getProductsPackagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.packages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.packages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsPackagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.packages.get({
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

export function getProductsPricesQueryKey() {
  return ['products', '/products/prices'] as const
}

export function getProductsPricesQueryOptions(
  options?: Parameters<typeof client.products.prices.get>[0],
) {
  return {
    queryKey: getProductsPricesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.prices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsPrices<
  TData = Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.prices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.prices.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsPricesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.prices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsPricesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.prices.get({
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

export function getProductsZonesQueryKey() {
  return ['products', '/products/zones'] as const
}

export function getProductsZonesQueryOptions(
  options?: Parameters<typeof client.products.zones.get>[0],
) {
  return {
    queryKey: getProductsZonesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.zones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsZones<
  TData = Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.zones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.zones.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsZonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.zones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsZonesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.zones.get({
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

export function getSelfQueryKey() {
  return ['self', '/self'] as const
}

export function getSelfQueryOptions(options?: Parameters<typeof client.self.get>[0]) {
  return {
    queryKey: getSelfQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelf<
  TData = Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.get({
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

export function getPutSelfMutationKey() {
  return ['self', '/self', 'PUT'] as const
}

export function getPutSelfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.put>[0]
      options?: Parameters<typeof client.self.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.put>[0]
            options?: Parameters<typeof client.self.put>[1]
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
  const mutationDefaults = getPutSelfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfMutationKey() {
  return ['self', '/self', 'DELETE'] as const
}

export function getDeleteSelfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.delete>[0]
      options?: Parameters<typeof client.self.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelf<
  TError = Exclude<Awaited<ReturnType<typeof client.self.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.self.delete>[0]
            options?: Parameters<typeof client.self.delete>[1]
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
  const mutationDefaults = getDeleteSelfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfAddonsQueryKey() {
  return ['self', '/self/addons'] as const
}

export function getSelfAddonsQueryOptions(options?: Parameters<typeof client.self.addons.get>[0]) {
  return {
    queryKey: getSelfAddonsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfAddons<
  TData = Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.addons.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfAddonsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.addons.get({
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

export function getPostSelfAddonsMutationKey() {
  return ['self', '/self/addons', 'POST'] as const
}

export function getPostSelfAddonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.addons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.addons.post>[0]
      options?: Parameters<typeof client.self.addons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.addons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.addons.post>[0]
            options?: Parameters<typeof client.self.addons.post>[1]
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
  const mutationDefaults = getPostSelfAddonsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSelfAddonsPreordersMutationKey() {
  return ['self', '/self/addons/preorders', 'POST'] as const
}

export function getPostSelfAddonsPreordersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.preorders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.addons.preorders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.addons.preorders.post>[0]
      options?: Parameters<typeof client.self.addons.preorders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfAddonsPreordersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons.preorders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfAddonsPreorders<
  TError = Exclude<Awaited<ReturnType<typeof client.self.addons.preorders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.addons.preorders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.self.addons.preorders.post>[0]
            options?: Parameters<typeof client.self.addons.preorders.post>[1]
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
  const mutationDefaults = getPostSelfAddonsPreordersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfAddonsAddonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
) {
  return ['self', '/self/addons/{addonId}', toValue(params)] as const
}

export function getSelfAddonsAddonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.self.addons>['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfAddonsAddonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfAddonsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfAddonsAddonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfAddonsAddonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .addons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfAddonsAddonIdMutationKey() {
  return ['self', '/self/addons/{addonId}', 'PUT'] as const
}

export function getPutSelfAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['put']>[1]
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
  const mutationDefaults = getPutSelfAddonsAddonIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfAddonsAddonIdMutationKey() {
  return ['self', '/self/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteSelfAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfAddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfAddonsAddonIdMutationOptions<TError, TOnMutateResult>(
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

export function getSelfAddonsAddonIdApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
) {
  return ['self', '/self/addons/{addonId}/applications', toValue(params)] as const
}

export function getSelfAddonsAddonIdApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.self.addons>['applications']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfAddonsAddonIdApplicationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfAddonsAddonIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['applications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfAddonsAddonIdApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfAddonsAddonIdApplicationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .addons(toValue(params))
          .applications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfAddonsAddonIdEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
) {
  return ['self', '/self/addons/{addonId}/env', toValue(params)] as const
}

export function getSelfAddonsAddonIdEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.self.addons>['env']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfAddonsAddonIdEnvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfAddonsAddonIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['env']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfAddonsAddonIdEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfAddonsAddonIdEnvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .addons(toValue(params))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfAddonsAddonIdPlanMutationKey() {
  return ['self', '/self/addons/{addonId}/plan', 'PUT'] as const
}

export function getPutSelfAddonsAddonIdPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAddonsAddonIdPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.addons(toValue(params)).plan.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfAddonsAddonIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['plan']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.addons>['plan']['put']>[1]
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
  const mutationDefaults = getPutSelfAddonsAddonIdPlanMutationOptions<TError, TOnMutateResult>(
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

export function getSelfAddonsAddonIdSsoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
) {
  return ['self', '/self/addons/{addonId}/sso', toValue(params)] as const
}

export function getSelfAddonsAddonIdSsoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.self.addons>['sso']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfAddonsAddonIdSsoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .sso.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfAddonsAddonIdSso<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['sso']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfAddonsAddonIdSsoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['sso']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfAddonsAddonIdSsoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .addons(toValue(params))
          .sso.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfAddonsAddonIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
) {
  return ['self', '/self/addons/{addonId}/tags', toValue(params)] as const
}

export function getSelfAddonsAddonIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.self.addons>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfAddonsAddonIdTagsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfAddonsAddonIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.addons>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfAddonsAddonIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.addons>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfAddonsAddonIdTagsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .addons(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfAddonsAddonIdTagsTagMutationKey() {
  return ['self', '/self/addons/{addonId}/tags/{tag}', 'PUT'] as const
}

export function getPutSelfAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.addons>['tags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .tags(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.addons>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['put']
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
  const mutationDefaults = getPutSelfAddonsAddonIdTagsTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSelfAddonsAddonIdTagsTagMutationKey() {
  return ['self', '/self/addons/{addonId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteSelfAddonsAddonIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.addons>['tags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfAddonsAddonIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .addons(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfAddonsAddonIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.addons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.addons>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.addons>['tags']>['delete']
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
  const mutationDefaults = getDeleteSelfAddonsAddonIdTagsTagMutationOptions<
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

export function getSelfApplicationsQueryKey() {
  return ['self', '/self/applications'] as const
}

export function getSelfApplicationsQueryOptions(
  options?: Parameters<typeof client.self.applications.get>[0],
) {
  return {
    queryKey: getSelfApplicationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.applications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfApplicationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.applications.get({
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

export function getPostSelfApplicationsMutationKey() {
  return ['self', '/self/applications', 'POST'] as const
}

export function getPostSelfApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.applications.post>[0]
      options?: Parameters<typeof client.self.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.self.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.applications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.self.applications.post>[0]
            options?: Parameters<typeof client.self.applications.post>[1]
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
  const mutationDefaults = getPostSelfApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfApplicationsAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}', toValue(params)] as const
}

export function getSelfApplicationsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdMutationKey() {
  return ['self', '/self/applications/{appId}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.applications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['put']>[1]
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
  const mutationDefaults = getPutSelfApplicationsAppIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSelfApplicationsAppIdMutationKey() {
  return ['self', '/self/applications/{appId}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdMutationOptions<TError, TOnMutateResult>(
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

export function getSelfApplicationsAppIdAddonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/addons', toValue(params)] as const
}

export function getSelfApplicationsAppIdAddonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdAddonsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdAddonsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSelfApplicationsAppIdAddonsMutationKey() {
  return ['self', '/self/applications/{appId}/addons', 'POST'] as const
}

export function getPostSelfApplicationsAppIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfApplicationsAppIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfApplicationsAppIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['addons']['post']>[1]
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
  const mutationDefaults = getPostSelfApplicationsAppIdAddonsMutationOptions<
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

export function getSelfApplicationsAppIdAddonsEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/addons/env', toValue(params)] as const
}

export function getSelfApplicationsAppIdAddonsEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['addons']['env']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdAddonsEnvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .addons.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdAddonsEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['addons']['env']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdAddonsEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['addons']['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdAddonsEnvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .addons.env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSelfApplicationsAppIdAddonsAddonIdMutationKey() {
  return ['self', '/self/applications/{appId}/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdAddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdAddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .addons(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdAddonsAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['addons']>['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdAddonsAddonIdMutationOptions<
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

export function getPutSelfApplicationsAppIdBranchMutationKey() {
  return ['self', '/self/applications/{appId}/branch', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdBranchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .branch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdBranch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['branch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['branch']['put']>[1]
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
  const mutationDefaults = getPutSelfApplicationsAppIdBranchMutationOptions<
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

export function getSelfApplicationsAppIdBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/branches', toValue(params)] as const
}

export function getSelfApplicationsAppIdBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdBranchesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdBranchesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .branches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdBuildflavorMutationKey() {
  return ['self', '/self/applications/{appId}/buildflavor', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdBuildflavorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdBuildflavorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .buildflavor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdBuildflavor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['buildflavor']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['buildflavor']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['buildflavor']['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdBuildflavorMutationOptions<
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

export function getSelfApplicationsAppIdDependenciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/dependencies', toValue(params)] as const
}

export function getSelfApplicationsAppIdDependenciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['dependencies']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdDependenciesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdDependenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['dependencies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdDependenciesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .dependencies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfApplicationsAppIdDependenciesEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/dependencies/env', toValue(params)] as const
}

export function getSelfApplicationsAppIdDependenciesEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.self.applications>['dependencies']['env']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdDependenciesEnvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .dependencies.env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdDependenciesEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']['env']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdDependenciesEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.self.applications>['dependencies']['env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdDependenciesEnvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .dependencies.env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return ['self', '/self/applications/{appId}/dependencies/{dependencyId}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .dependencies(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationKey() {
  return ['self', '/self/applications/{appId}/dependencies/{dependencyId}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .dependencies(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdDependenciesDependencyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['dependencies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['dependencies']>['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdDependenciesDependencyIdMutationOptions<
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

export function getSelfApplicationsAppIdDependentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/dependents', toValue(params)] as const
}

export function getSelfApplicationsAppIdDependentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['dependents']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdDependentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .dependents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdDependents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['dependents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdDependentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['dependents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdDependentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .dependents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfApplicationsAppIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/applications/{appId}/deployments', toValue(params), keyArgs] as const
}

export function getSelfApplicationsAppIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['deployments']>[0]
  >,
) {
  return [
    'self',
    '/self/applications/{appId}/deployments/{deploymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSelfApplicationsAppIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSelfApplicationsAppIdDeploymentsDeploymentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey() {
  return [
    'self',
    '/self/applications/{appId}/deployments/{deploymentId}/instances',
    'DELETE',
  ] as const
}

export function getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['deployments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.self.applications>['deployments']
          >['instances']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .deployments(toValue(params2))
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.self.applications>['deployments']
        >['instances']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.self.applications>['deployments']
                >['instances']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.self.applications>['deployments']
              >['instances']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.self.applications>['deployments']
              >['instances']['delete']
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
    getDeleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesMutationOptions<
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

export function getSelfApplicationsAppIdEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/env', toValue(params)] as const
}

export function getSelfApplicationsAppIdEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['env']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdEnvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdEnvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdEnvMutationKey() {
  return ['self', '/self/applications/{appId}/env', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.applications(toValue(params)).env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['env']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.applications>['env']['put']>[1]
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
  const mutationDefaults = getPutSelfApplicationsAppIdEnvMutationOptions<TError, TOnMutateResult>(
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

export function getPutSelfApplicationsAppIdEnvEnvNameMutationKey() {
  return ['self', '/self/applications/{appId}/env/{envName}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['env']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .env(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getDeleteSelfApplicationsAppIdEnvEnvNameMutationKey() {
  return ['self', '/self/applications/{appId}/env/{envName}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdEnvEnvNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['env']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdEnvEnvNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .env(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdEnvEnvName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['env']>['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdEnvEnvNameMutationOptions<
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

export function getSelfApplicationsAppIdExposedEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/exposed_env', toValue(params)] as const
}

export function getSelfApplicationsAppIdExposedEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdExposedEnvQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .exposed_env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdExposedEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdExposedEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdExposedEnvQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .exposed_env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdExposedEnvMutationKey() {
  return ['self', '/self/applications/{appId}/exposed_env', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdExposedEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdExposedEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .exposed_env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdExposedEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['exposed_env']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['exposed_env']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['exposed_env']['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdExposedEnvMutationOptions<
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

export function getSelfApplicationsAppIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/instances', toValue(params)] as const
}

export function getSelfApplicationsAppIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSelfApplicationsAppIdInstancesMutationKey() {
  return ['self', '/self/applications/{appId}/instances', 'POST'] as const
}

export function getPostSelfApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['instances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['instances']['post']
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
  const mutationDefaults = getPostSelfApplicationsAppIdInstancesMutationOptions<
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

export function getDeleteSelfApplicationsAppIdInstancesMutationKey() {
  return ['self', '/self/applications/{appId}/instances', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .instances.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['instances']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.applications>['instances']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['instances']['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdInstancesMutationOptions<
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

export function getSelfApplicationsAppIdInstancesInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['instances']>[0]
  >,
) {
  return [
    'self',
    '/self/applications/{appId}/instances/{instanceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSelfApplicationsAppIdInstancesInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdInstancesInstanceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .instances(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdInstancesInstanceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.self.applications>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdInstancesInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.self.applications>['instances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSelfApplicationsAppIdInstancesInstanceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .instances(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfApplicationsAppIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/tags', toValue(params)] as const
}

export function getSelfApplicationsAppIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdTagsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdTagsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdTagsTagMutationKey() {
  return ['self', '/self/applications/{appId}/tags/{tag}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['tags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .tags(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdTagsTagMutationOptions<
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

export function getDeleteSelfApplicationsAppIdTagsTagMutationKey() {
  return ['self', '/self/applications/{appId}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['tags']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['tags']>['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdTagsTagMutationOptions<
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

export function getSelfApplicationsAppIdVhostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/vhosts', toValue(params)] as const
}

export function getSelfApplicationsAppIdVhostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.self.applications>['vhosts']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdVhostsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .vhosts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdVhosts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdVhostsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.applications>['vhosts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdVhostsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .vhosts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfApplicationsAppIdVhostsFavouriteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
) {
  return ['self', '/self/applications/{appId}/vhosts/favourite', toValue(params)] as const
}

export function getSelfApplicationsAppIdVhostsFavouriteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: Parameters<
    ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSelfApplicationsAppIdVhostsFavouriteQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .vhosts.favourite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfApplicationsAppIdVhostsFavourite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfApplicationsAppIdVhostsFavouriteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.self.applications>['vhosts']['favourite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfApplicationsAppIdVhostsFavouriteQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .applications(toValue(params))
          .vhosts.favourite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfApplicationsAppIdVhostsFavouriteMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/favourite', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .vhosts.favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getDeleteSelfApplicationsAppIdVhostsFavouriteMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/favourite', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdVhostsFavouriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdVhostsFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .vhosts.favourite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdVhostsFavourite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.self.applications>['vhosts']['favourite']['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdVhostsFavouriteMutationOptions<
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

export function getPutSelfApplicationsAppIdVhostsDomainMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/{domain}', 'PUT'] as const
}

export function getPutSelfApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .vhosts(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['put']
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
  const mutationDefaults = getPutSelfApplicationsAppIdVhostsDomainMutationOptions<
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

export function getDeleteSelfApplicationsAppIdVhostsDomainMutationKey() {
  return ['self', '/self/applications/{appId}/vhosts/{domain}', 'DELETE'] as const
}

export function getDeleteSelfApplicationsAppIdVhostsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfApplicationsAppIdVhostsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .applications(toValue(params))
        .vhosts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfApplicationsAppIdVhostsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.self.applications>['vhosts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.self.applications>['vhosts']>['delete']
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
  const mutationDefaults = getDeleteSelfApplicationsAppIdVhostsDomainMutationOptions<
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

export function getPutSelfAvatarMutationKey() {
  return ['self', '/self/avatar', 'PUT'] as const
}

export function getPutSelfAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.avatar.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.avatar.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.avatar.put>[0]
      options?: Parameters<typeof client.self.avatar.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.avatar.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.self.avatar.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.avatar.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.avatar.put>[0]
            options?: Parameters<typeof client.self.avatar.put>[1]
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
  const mutationDefaults = getPutSelfAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSelfChangePasswordMutationKey() {
  return ['self', '/self/change_password', 'PUT'] as const
}

export function getPutSelfChangePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.change_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.change_password.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.change_password.put>[0]
      options?: Parameters<typeof client.self.change_password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.change_password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfChangePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.self.change_password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.change_password.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.change_password.put>[0]
            options?: Parameters<typeof client.self.change_password.put>[1]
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
  const mutationDefaults = getPutSelfChangePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfCliTokensQueryKey(
  options?: Parameters<typeof client.self.cli_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/cli_tokens', keyArgs] as const
}

export function getSelfCliTokensQueryOptions(
  options?: Parameters<typeof client.self.cli_tokens.get>[0],
) {
  return {
    queryKey: getSelfCliTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.cli_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfCliTokens<
  TData = Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.cli_tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.cli_tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfCliTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.cli_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfCliTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.cli_tokens.get({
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

export function getSelfConfirmationEmailQueryKey() {
  return ['self', '/self/confirmation_email'] as const
}

export function getSelfConfirmationEmailQueryOptions(
  options?: Parameters<typeof client.self.confirmation_email.get>[0],
) {
  return {
    queryKey: getSelfConfirmationEmailQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.confirmation_email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfConfirmationEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.confirmation_email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.confirmation_email.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfConfirmationEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.confirmation_email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfConfirmationEmailQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.confirmation_email.get({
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

export function getSelfConsumersQueryKey() {
  return ['self', '/self/consumers'] as const
}

export function getSelfConsumersQueryOptions(
  options?: Parameters<typeof client.self.consumers.get>[0],
) {
  return {
    queryKey: getSelfConsumersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.consumers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfConsumers<
  TData = Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.consumers.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfConsumersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.consumers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfConsumersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.consumers.get({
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

export function getPostSelfConsumersMutationKey() {
  return ['self', '/self/consumers', 'POST'] as const
}

export function getPostSelfConsumersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.consumers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.self.consumers.post>[0]
      options?: Parameters<typeof client.self.consumers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.consumers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.self.consumers.post>[0]
            options?: Parameters<typeof client.self.consumers.post>[1]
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
  const mutationDefaults = getPostSelfConsumersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfConsumersKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
) {
  return ['self', '/self/consumers/{key}', toValue(params)] as const
}

export function getSelfConsumersKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
  options?: Parameters<ReturnType<typeof client.self.consumers>['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfConsumersKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .consumers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfConsumersKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfConsumersKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.consumers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfConsumersKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .consumers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfConsumersKeyMutationKey() {
  return ['self', '/self/consumers/{key}', 'PUT'] as const
}

export function getPutSelfConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.consumers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.consumers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.consumers>['put']>[1]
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
  const mutationDefaults = getPutSelfConsumersKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfConsumersKeyMutationKey() {
  return ['self', '/self/consumers/{key}', 'DELETE'] as const
}

export function getDeleteSelfConsumersKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfConsumersKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.consumers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfConsumersKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.consumers>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfConsumersKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfConsumersKeySecretQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
) {
  return ['self', '/self/consumers/{key}/secret', toValue(params)] as const
}

export function getSelfConsumersKeySecretQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
  options?: Parameters<ReturnType<typeof client.self.consumers>['secret']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfConsumersKeySecretQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .consumers(toValue(params))
        .secret.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfConsumersKeySecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.consumers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.consumers>['secret']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfConsumersKeySecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.consumers>['secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfConsumersKeySecretQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .consumers(toValue(params))
          .secret.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfConsumptionsQueryKey(
  options?: Parameters<typeof client.self.consumptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/consumptions', keyArgs] as const
}

export function getSelfConsumptionsQueryOptions(
  options?: Parameters<typeof client.self.consumptions.get>[0],
) {
  return {
    queryKey: getSelfConsumptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.consumptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfConsumptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.consumptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.consumptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.consumptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.consumptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfConsumptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.consumptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfConsumptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.consumptions.get({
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

export function getSelfCreditsQueryKey() {
  return ['self', '/self/credits'] as const
}

export function getSelfCreditsQueryOptions(
  options?: Parameters<typeof client.self.credits.get>[0],
) {
  return {
    queryKey: getSelfCreditsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.credits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfCredits<
  TData = Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.credits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.credits.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfCreditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.credits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfCreditsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.credits.get({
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

export function getSelfEmailsQueryKey() {
  return ['self', '/self/emails'] as const
}

export function getSelfEmailsQueryOptions(options?: Parameters<typeof client.self.emails.get>[0]) {
  return {
    queryKey: getSelfEmailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfEmails<
  TData = Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.emails.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfEmailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.emails.get({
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

export function getPutSelfEmailsEmailMutationKey() {
  return ['self', '/self/emails/{email}', 'PUT'] as const
}

export function getPutSelfEmailsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.emails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfEmailsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.emails(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.emails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.emails>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.emails>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.emails>['put']>[1]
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
  const mutationDefaults = getPutSelfEmailsEmailMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfEmailsEmailMutationKey() {
  return ['self', '/self/emails/{email}', 'DELETE'] as const
}

export function getDeleteSelfEmailsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.emails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfEmailsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.emails(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfEmailsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.emails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.emails>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.emails>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.emails>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfEmailsEmailMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfIdQueryKey() {
  return ['self', '/self/id'] as const
}

export function getSelfIdQueryOptions(options?: Parameters<typeof client.self.id.get>[0]) {
  return {
    queryKey: getSelfIdQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.id.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfId<
  TData = Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.id.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.id.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.id.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfIdQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.id.get({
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

export function getSelfInstancesQueryKey() {
  return ['self', '/self/instances'] as const
}

export function getSelfInstancesQueryOptions(
  options?: Parameters<typeof client.self.instances.get>[0],
) {
  return {
    queryKey: getSelfInstancesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfInstances<
  TData = Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.instances.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfInstancesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.instances.get({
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

export function getSelfKeysQueryKey() {
  return ['self', '/self/keys'] as const
}

export function getSelfKeysQueryOptions(options?: Parameters<typeof client.self.keys.get>[0]) {
  return {
    queryKey: getSelfKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfKeys<
  TData = Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.keys.get({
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

export function getPutSelfKeysKeyMutationKey() {
  return ['self', '/self/keys/{key}', 'PUT'] as const
}

export function getPutSelfKeysKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.keys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.keys(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfKeysKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.keys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.self.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.keys>['put']>[1]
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
  const mutationDefaults = getPutSelfKeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfKeysKeyMutationKey() {
  return ['self', '/self/keys/{key}', 'DELETE'] as const
}

export function getDeleteSelfKeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.keys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfKeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfKeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.keys>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfKeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSelfMfaKindMutationKey() {
  return ['self', '/self/mfa/{kind}', 'PUT'] as const
}

export function getPutSelfMfaKindMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfMfaKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfMfaKind<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['put']>[1]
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
  const mutationDefaults = getPutSelfMfaKindMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSelfMfaKindMutationKey() {
  return ['self', '/self/mfa/{kind}', 'POST'] as const
}

export function getPostSelfMfaKindMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfMfaKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfMfaKind<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['post']>[1]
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
  const mutationDefaults = getPostSelfMfaKindMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfMfaKindMutationKey() {
  return ['self', '/self/mfa/{kind}', 'DELETE'] as const
}

export function getDeleteSelfMfaKindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfMfaKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.mfa(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfMfaKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfMfaKindMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfMfaKindBackupcodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
) {
  return ['self', '/self/mfa/{kind}/backupcodes', toValue(params)] as const
}

export function getSelfMfaKindBackupcodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
  options?: Parameters<ReturnType<typeof client.self.mfa>['backupcodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfMfaKindBackupcodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self
        .mfa(toValue(params))
        .backupcodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfMfaKindBackupcodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['backupcodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfMfaKindBackupcodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.mfa>['backupcodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfMfaKindBackupcodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self
          .mfa(toValue(params))
          .backupcodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSelfMfaKindConfirmationMutationKey() {
  return ['self', '/self/mfa/{kind}/confirmation', 'POST'] as const
}

export function getPostSelfMfaKindConfirmationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfMfaKindConfirmationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self
        .mfa(toValue(params))
        .confirmation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfMfaKindConfirmation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.mfa>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.mfa>['confirmation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.self.mfa>['confirmation']['post']>[1]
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
  const mutationDefaults = getPostSelfMfaKindConfirmationMutationOptions<TError, TOnMutateResult>(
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

export function getSelfPaymentInfoQueryKey() {
  return ['self', '/self/payment-info'] as const
}

export function getSelfPaymentInfoQueryOptions(
  options?: Parameters<(typeof client.self)['payment-info']['get']>[0],
) {
  return {
    queryKey: getSelfPaymentInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self['payment-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.self)['payment-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.self)['payment-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self['payment-info'].get({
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

export function getSelfPaymentsBillingsQueryKey() {
  return ['self', '/self/payments/billings'] as const
}

export function getSelfPaymentsBillingsQueryOptions(
  options?: Parameters<typeof client.self.payments.billings.get>[0],
) {
  return {
    queryKey: getSelfPaymentsBillingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments.billings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsBillings<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.billings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.billings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.payments.billings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsBillingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.billings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentsBillingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments.billings.get({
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

export function getPostSelfPaymentsBillingsMutationKey() {
  return ['self', '/self/payments/billings', 'POST'] as const
}

export function getPostSelfPaymentsBillingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.billings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.billings.post>[0]
      options?: Parameters<typeof client.self.payments.billings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfPaymentsBillingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.billings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfPaymentsBillings<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.billings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.billings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.billings.post>[0]
            options?: Parameters<typeof client.self.payments.billings.post>[1]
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
  const mutationDefaults = getPostSelfPaymentsBillingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfPaymentsBillingsBidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>,
) {
  return ['self', '/self/payments/billings/{bid}', toValue(params)] as const
}

export function getSelfPaymentsBillingsBidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>,
  options?: Parameters<ReturnType<typeof client.self.payments.billings>['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfPaymentsBillingsBidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments
        .billings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsBillingsBid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsBillingsBidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.payments.billings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfPaymentsBillingsBidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments
          .billings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSelfPaymentsBillingsBidMutationKey() {
  return ['self', '/self/payments/billings/{bid}', 'PUT'] as const
}

export function getPutSelfPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments
        .billings(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.billings>['put']>[1]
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
  const mutationDefaults = getPutSelfPaymentsBillingsBidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSelfPaymentsBillingsBidMutationKey() {
  return ['self', '/self/payments/billings/{bid}', 'DELETE'] as const
}

export function getDeleteSelfPaymentsBillingsBidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfPaymentsBillingsBidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments
        .billings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfPaymentsBillingsBid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.billings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.billings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.billings>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfPaymentsBillingsBidMutationOptions<TError, TOnMutateResult>(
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

export function getSelfPaymentsFullpricePriceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.fullprice>[0]>,
) {
  return ['self', '/self/payments/fullprice/{price}', toValue(params)] as const
}

export function getSelfPaymentsFullpricePriceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.fullprice>[0]>,
  options?: Parameters<ReturnType<typeof client.self.payments.fullprice>['get']>[0],
) {
  return {
    queryKey: computed(() => getSelfPaymentsFullpricePriceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments
        .fullprice(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsFullpricePrice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.fullprice>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.fullprice>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsFullpricePriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.self.payments.fullprice>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSelfPaymentsFullpricePriceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments
          .fullprice(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSelfPaymentsMethodsQueryKey() {
  return ['self', '/self/payments/methods'] as const
}

export function getSelfPaymentsMethodsQueryOptions(
  options?: Parameters<typeof client.self.payments.methods.get>[0],
) {
  return {
    queryKey: getSelfPaymentsMethodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.methods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentsMethodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments.methods.get({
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

export function getPostSelfPaymentsMethodsMutationKey() {
  return ['self', '/self/payments/methods', 'POST'] as const
}

export function getPostSelfPaymentsMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.payments.methods.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.methods.post>[0]
      options?: Parameters<typeof client.self.payments.methods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSelfPaymentsMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.methods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSelfPaymentsMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.methods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.methods.post>[0]
            options?: Parameters<typeof client.self.payments.methods.post>[1]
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
  const mutationDefaults = getPostSelfPaymentsMethodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfPaymentsMethodsDefaultQueryKey() {
  return ['self', '/self/payments/methods/default'] as const
}

export function getSelfPaymentsMethodsDefaultQueryOptions(
  options?: Parameters<typeof client.self.payments.methods.default.get>[0],
) {
  return {
    queryKey: getSelfPaymentsMethodsDefaultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments.methods.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsMethodsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsMethodsDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.methods.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentsMethodsDefaultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments.methods.default.get({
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

export function getPutSelfPaymentsMethodsDefaultMutationKey() {
  return ['self', '/self/payments/methods/default', 'PUT'] as const
}

export function getPutSelfPaymentsMethodsDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.methods.default.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.methods.default.put>[0]
      options?: Parameters<typeof client.self.payments.methods.default.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfPaymentsMethodsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.methods.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfPaymentsMethodsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.methods.default.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.methods.default.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.methods.default.put>[0]
            options?: Parameters<typeof client.self.payments.methods.default.put>[1]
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
  const mutationDefaults = getPutSelfPaymentsMethodsDefaultMutationOptions<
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

export function getDeleteSelfPaymentsMethodsMIdMutationKey() {
  return ['self', '/self/payments/methods/{mId}', 'DELETE'] as const
}

export function getDeleteSelfPaymentsMethodsMIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.payments.methods>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfPaymentsMethodsMIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments
        .methods(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfPaymentsMethodsMId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.payments.methods>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.payments.methods>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.payments.methods>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfPaymentsMethodsMIdMutationOptions<TError, TOnMutateResult>(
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

export function getSelfPaymentsMonthlyinvoiceQueryKey() {
  return ['self', '/self/payments/monthlyinvoice'] as const
}

export function getSelfPaymentsMonthlyinvoiceQueryOptions(
  options?: Parameters<typeof client.self.payments.monthlyinvoice.get>[0],
) {
  return {
    queryKey: getSelfPaymentsMonthlyinvoiceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments.monthlyinvoice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsMonthlyinvoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsMonthlyinvoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.monthlyinvoice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentsMonthlyinvoiceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments.monthlyinvoice.get({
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

export function getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationKey() {
  return ['self', '/self/payments/monthlyinvoice/maxcredit', 'PUT'] as const
}

export function getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
      options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.monthlyinvoice.maxcredit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSelfPaymentsMonthlyinvoiceMaxcredit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.monthlyinvoice.maxcredit.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[0]
            options?: Parameters<typeof client.self.payments.monthlyinvoice.maxcredit.put>[1]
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
  const mutationDefaults = getPutSelfPaymentsMonthlyinvoiceMaxcreditMutationOptions<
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

export function getSelfPaymentsRecurringQueryKey() {
  return ['self', '/self/payments/recurring'] as const
}

export function getSelfPaymentsRecurringQueryOptions(
  options?: Parameters<typeof client.self.payments.recurring.get>[0],
) {
  return {
    queryKey: getSelfPaymentsRecurringQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments.recurring.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsRecurring<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.payments.recurring.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.payments.recurring.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsRecurringQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.recurring.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentsRecurringQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments.recurring.get({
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

export function getDeleteSelfPaymentsRecurringMutationKey() {
  return ['self', '/self/payments/recurring', 'DELETE'] as const
}

export function getDeleteSelfPaymentsRecurringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.recurring.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.self.payments.recurring.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.self.payments.recurring.delete>[0]
      options?: Parameters<typeof client.self.payments.recurring.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfPaymentsRecurringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.payments.recurring.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfPaymentsRecurring<
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.recurring.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.recurring.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.self.payments.recurring.delete>[0]
            options?: Parameters<typeof client.self.payments.recurring.delete>[1]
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
  const mutationDefaults = getDeleteSelfPaymentsRecurringMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfPaymentsTokensStripeQueryKey() {
  return ['self', '/self/payments/tokens/stripe'] as const
}

export function getSelfPaymentsTokensStripeQueryOptions(
  options?: Parameters<typeof client.self.payments.tokens.stripe.get>[0],
) {
  return {
    queryKey: getSelfPaymentsTokensStripeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.payments.tokens.stripe.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfPaymentsTokensStripe<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.payments.tokens.stripe.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfPaymentsTokensStripeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.payments.tokens.stripe.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfPaymentsTokensStripeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.payments.tokens.stripe.get({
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

export function getSelfTokensQueryKey() {
  return ['self', '/self/tokens'] as const
}

export function getSelfTokensQueryOptions(options?: Parameters<typeof client.self.tokens.get>[0]) {
  return {
    queryKey: getSelfTokensQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfTokens<
  TData = Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.self.tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getSelfTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfTokensQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.tokens.get({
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

export function getDeleteSelfTokensMutationKey() {
  return ['self', '/self/tokens', 'DELETE'] as const
}

export function getDeleteSelfTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.self.tokens.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.self.tokens.delete>[0]
      options?: Parameters<typeof client.self.tokens.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.self.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.self.tokens.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.self.tokens.delete>[0]
            options?: Parameters<typeof client.self.tokens.delete>[1]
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
  const mutationDefaults = getDeleteSelfTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSelfTokensTokenMutationKey() {
  return ['self', '/self/tokens/{token}', 'DELETE'] as const
}

export function getDeleteSelfTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.self.tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSelfTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.self.tokens(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSelfTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.self.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.self.tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.self.tokens>['delete']>[1]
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
  const mutationDefaults = getDeleteSelfTokensTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSelfValidateEmailQueryKey(
  options?: Parameters<typeof client.self.validate_email.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['self', '/self/validate_email', keyArgs] as const
}

export function getSelfValidateEmailQueryOptions(
  options?: Parameters<typeof client.self.validate_email.get>[0],
) {
  return {
    queryKey: getSelfValidateEmailQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.self.validate_email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSelfValidateEmail<
  TData = Extract<
    Awaited<ReturnType<typeof client.self.validate_email.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.self.validate_email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.self.validate_email.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.self.validate_email.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSelfValidateEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.self.validate_email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSelfValidateEmailQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.self.validate_email.get({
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

export function getSummaryQueryKey() {
  return ['summary', '/summary'] as const
}

export function getSummaryQueryOptions(options?: Parameters<typeof client.summary.get>[0]) {
  return {
    queryKey: getSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSummary<
  TData = Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.summary.get>>, { error: null }>['data'],
          ReturnType<typeof getSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.summary.get({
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

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return ['users', '/users/{id}', toValue(params)] as const
}

export function getUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersId<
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
          ReturnType<typeof getUsersIdQueryKey>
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
      queryKey: computed(() => getUsersIdQueryKey(params)),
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

export function getUsersIdApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/applications', toValue(params)] as const
}

export function getUsersIdApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['applications']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdApplicationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['applications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdApplicationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .applications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdGitInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/git-info', toValue(params)] as const
}

export function getUsersUserIdGitInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['git-info']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdGitInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['git-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserIdGitInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['git-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdGitInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['git-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdGitInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['git-info'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ProvidersAddonMatomoResourcesMutationKey() {
  return ['v2', '/v2/providers/addon-matomo/resources', 'POST'] as const
}

export function getPostV2ProvidersAddonMatomoResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
      options?: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProvidersAddonMatomoResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.providers['addon-matomo'].resources.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProvidersAddonMatomoResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.providers)['addon-matomo']['resources']['post']>[0]
            options?: Parameters<
              (typeof client.v2.providers)['addon-matomo']['resources']['post']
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
  const mutationDefaults = getPostV2ProvidersAddonMatomoResourcesMutationOptions<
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

export function getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationKey() {
  return ['v2', '/v2/providers/addon-matomo/resources/{matomoId}', 'DELETE'] as const
}

export function getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2.providers)['addon-matomo']['resources']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.providers['addon-matomo']
        .resources(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ProvidersAddonMatomoResourcesMatomoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2.providers)['addon-matomo']['resources']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.providers)['addon-matomo']['resources']>['delete']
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
  const mutationDefaults = getDeleteV2ProvidersAddonMatomoResourcesMatomoIdMutationOptions<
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

export function getV3LogsAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
) {
  return ['v3', '/v3/logs/{appId}', toValue(params)] as const
}

export function getV3LogsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3LogsAppIdDrainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
) {
  return ['v3', '/v3/logs/{appId}/drains', toValue(params)] as const
}

export function getV3LogsAppIdDrainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsAppIdDrainsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        .drains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsAppIdDrains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsAppIdDrainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsAppIdDrainsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          .drains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3LogsAppIdDrainsMutationKey() {
  return ['v3', '/v3/logs/{appId}/drains', 'POST'] as const
}

export function getPostV3LogsAppIdDrainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LogsAppIdDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.logs(toValue(params)).drains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3LogsAppIdDrains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['drains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.logs>['drains']['post']>[1]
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
  const mutationDefaults = getPostV3LogsAppIdDrainsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3LogsAppIdDrainsIdOrUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.logs>['drains']>[0]>,
) {
  return ['v3', '/v3/logs/{appId}/drains/:idOrUrl', toValue(params), toValue(params2)] as const
}

export function getV3LogsAppIdDrainsIdOrUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.logs>['drains']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsAppIdDrainsIdOrUrlQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        .drains(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsAppIdDrainsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.logs>['drains']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsAppIdDrainsIdOrUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsAppIdDrainsIdOrUrlQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          .drains(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3LogsAppIdDrainsIdOrUrlMutationKey() {
  return ['v3', '/v3/logs/{appId}/drains/:idOrUrl', 'DELETE'] as const
}

export function getDeleteV3LogsAppIdDrainsIdOrUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.logs>['drains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3LogsAppIdDrainsIdOrUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        .drains(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3LogsAppIdDrainsIdOrUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.logs>['drains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.logs>['drains']>['delete']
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
  const mutationDefaults = getDeleteV3LogsAppIdDrainsIdOrUrlMutationOptions<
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

export function getV3LogsAppIdLogsChunkedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
) {
  return ['v3', '/v3/logs/{appId}/logs-chunked', toValue(params)] as const
}

export function getV3LogsAppIdLogsChunkedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsAppIdLogsChunkedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        ['logs-chunked'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsAppIdLogsChunked<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsAppIdLogsChunkedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-chunked']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsAppIdLogsChunkedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          ['logs-chunked'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3LogsAppIdLogsSocketQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
) {
  return ['v3', '/v3/logs/{appId}/logs-socket', toValue(params)] as const
}

export function getV3LogsAppIdLogsSocketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.logs>['logs-socket']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3LogsAppIdLogsSocketQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .logs(toValue(params))
        ['logs-socket'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3LogsAppIdLogsSocket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.logs>['logs-socket']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3LogsAppIdLogsSocketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.logs>['logs-socket']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3LogsAppIdLogsSocketQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .logs(toValue(params))
          ['logs-socket'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0]
  >,
) {
  return ['v4', '/v4/addon-providers/addon-matomo/addons/{matomoId}', toValue(params)] as const
}

export function getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4['addon-providers']['addon-matomo']
        .addons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4AddonProvidersAddonMatomoAddonsMatomoId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['addons']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4AddonProvidersAddonMatomoAddonsMatomoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4['addon-providers']['addon-matomo']
          .addons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4AddonProvidersAddonMatomoTokenValidateQueryKey(
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/addon-providers/addon-matomo/token/validate', keyArgs] as const
}

export function getV4AddonProvidersAddonMatomoTokenValidateQueryOptions(
  options?: Parameters<
    (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
  >[0],
) {
  return {
    queryKey: getV4AddonProvidersAddonMatomoTokenValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4['addon-providers']['addon-matomo'].token.validate.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useV4AddonProvidersAddonMatomoTokenValidate<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4AddonProvidersAddonMatomoTokenValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v4)['addon-providers']['addon-matomo']['token']['validate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4AddonProvidersAddonMatomoTokenValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4['addon-providers'][
          'addon-matomo'
        ].token.validate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
) {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
    toValue(params),
  ] as const
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4['addon-providers']['config-provider']
        .addons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4AddonProvidersConfigProviderAddonsConfigurationProviderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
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
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
) {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    toValue(params),
  ] as const
}

export function getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4['addon-providers']['config-provider']
        .addons(toValue(params))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['env']['get']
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
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['env']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4['addon-providers']['config-provider']
          .addons(toValue(params))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationKey() {
  return [
    'v4',
    '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    'PUT',
  ] as const
}

export function getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v4)['addon-providers']['config-provider']['addons']
          >['env']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4['addon-providers']['config-provider']
        .addons(toValue(params))
        .env.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v4)['addon-providers']['config-provider']['addons']>['env']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v4)['addon-providers']['config-provider']['addons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v4)['addon-providers']['config-provider']['addons']
                >['env']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v4)['addon-providers']['config-provider']['addons']
              >['env']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v4)['addon-providers']['config-provider']['addons']
              >['env']['put']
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
    getPutV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnvMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
) {
  return ['v4', '/v4/networkgroups/organisations/{ownerId}/networkgroups', toValue(params)] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationKey() {
  return ['v4', '/v4/networkgroups/organisations/{ownerId}/networkgroups', 'POST'] as const
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NetworkgroupsOrganisationsOwnerIdNetworkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']['post']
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
  const mutationDefaults = getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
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
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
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
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMutationOptions<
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

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
    'POST',
  ] as const
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        ['external-peers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['external-peers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['external-peers']['post']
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
    getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersMutationOptions<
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

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers/{peerId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['external-peers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['external-peers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        ['external-peers'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['external-peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['external-peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['external-peers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['external-peers']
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
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerIdMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['members']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']['get']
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
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    'POST',
  ] as const
}

export function getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
              >['members']['post']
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
    getPostV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
    >[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .members(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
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
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['members']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['members']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['members']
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
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .members(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['members']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .members(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['members']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['members']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['members']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['members']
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
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberIdMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['peers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .peers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']['get']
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
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['peers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .peers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .peers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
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
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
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
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .peers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationKey() {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    'DELETE',
  ] as const
}

export function getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
            >['peers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .peers(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['peers']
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
    getDeleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdMutationOptions<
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >['wireguard']['configuration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .peers(toValue(params3))
        .wireguard.configuration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['wireguard']['configuration']['get']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['wireguard']['configuration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .peers(toValue(params3))
          .wireguard.configuration.get({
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration/stream',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
    >['wireguard']['configuration']['stream']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .peers(toValue(params3))
        .wireguard.configuration.stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
          >['peers']
        >['wireguard']['configuration']['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>['peers']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['wireguard']['configuration']['stream']['get']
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
                    ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                  >['peers']
                >['wireguard']['configuration']['stream']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['peers']
      >['wireguard']['configuration']['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStreamQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .peers(toValue(params3))
          .wireguard.configuration.stream.get({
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

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
) {
  return [
    'v4',
    '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
    >['stream']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.networkgroups
        .organisations(toValue(params))
        .networkgroups(toValue(params2))
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
        >['stream']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.networkgroups.organisations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['stream']['get']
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
                  ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
                >['stream']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.networkgroups.organisations>['networkgroups']
      >['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStreamQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.networkgroups
          .organisations(toValue(params))
          .networkgroups(toValue(params2))
          .stream.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVendorAddonsMutationKey() {
  return ['vendor', '/vendor//addons', 'POST'] as const
}

export function getPostVendorAddonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vendor.addons.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.vendor.addons.post>[0]
      options?: Parameters<typeof client.vendor.addons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVendorAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVendorAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.vendor.addons.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.vendor.addons.post>[0]
            options?: Parameters<typeof client.vendor.addons.post>[1]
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
  const mutationDefaults = getPostVendorAddonsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVendorAppsAddonIdLogscollectorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
) {
  return ['vendor', '/vendor//apps/{addonId}/logscollector', toValue(params)] as const
}

export function getVendorAppsAddonIdLogscollectorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.vendor.apps>['logscollector']['get']>[0],
) {
  return {
    queryKey: computed(() => getVendorAppsAddonIdLogscollectorQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vendor
        .apps(toValue(params))
        .logscollector.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVendorAppsAddonIdLogscollector<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['logscollector']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVendorAppsAddonIdLogscollectorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vendor.apps>['logscollector']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVendorAppsAddonIdLogscollectorQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vendor
          .apps(toValue(params))
          .logscollector.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVendorAppsQueryKey(options?: Parameters<typeof client.vendor.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vendor', '/vendor/apps', keyArgs] as const
}

export function getVendorAppsQueryOptions(options?: Parameters<typeof client.vendor.apps.get>[0]) {
  return {
    queryKey: getVendorAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vendor.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVendorApps<
  TData = Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vendor.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vendor.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getVendorAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vendor.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVendorAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vendor.apps.get({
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

export function getVendorAppsAddonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
) {
  return ['vendor', '/vendor/apps/{addonId}', toValue(params)] as const
}

export function getVendorAppsAddonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.vendor.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getVendorAppsAddonIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vendor
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVendorAppsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVendorAppsAddonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vendor.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVendorAppsAddonIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vendor
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutVendorAppsAddonIdMutationKey() {
  return ['vendor', '/vendor/apps/{addonId}', 'PUT'] as const
}

export function getPutVendorAppsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVendorAppsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor.apps(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVendorAppsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.vendor.apps>['put']>[1]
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
  const mutationDefaults = getPutVendorAppsAddonIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVendorAppsAddonIdConsumptionsMutationKey() {
  return ['vendor', '/vendor/apps/{addonId}/consumptions', 'POST'] as const
}

export function getPostVendorAppsAddonIdConsumptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVendorAppsAddonIdConsumptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor
        .apps(toValue(params))
        .consumptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVendorAppsAddonIdConsumptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['consumptions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.vendor.apps>['consumptions']['post']>[1]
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
  const mutationDefaults = getPostVendorAppsAddonIdConsumptionsMutationOptions<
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

export function getPutVendorAppsAddonIdMigrationCallbackMutationKey() {
  return ['vendor', '/vendor/apps/{addonId}/migration_callback', 'PUT'] as const
}

export function getPutVendorAppsAddonIdMigrationCallbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
      options?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVendorAppsAddonIdMigrationCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vendor
        .apps(toValue(params))
        .migration_callback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVendorAppsAddonIdMigrationCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vendor.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.vendor.apps>['migration_callback']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.vendor.apps>['migration_callback']['put']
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
  const mutationDefaults = getPutVendorAppsAddonIdMigrationCallbackMutationOptions<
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
